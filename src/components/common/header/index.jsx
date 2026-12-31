import * as N from "@/apis/notification";
import bell_active from "@/assets/icon/icon_bell_active.svg";
import bell_disabled from "@/assets/icon/icon_bell_disabled.svg";
import magnify from "@/assets/icon/icon_magnify.svg";
import logo from "@/assets/logo.svg";
import Button from "@/components/common/button/default";
import NotificationPanel from "@/components/common/header/notification";
import ProfileImage from "@/components/common/profile";
import { MENU } from "@/constants/menu.js";
import { useAuth } from "@/contexts/authContext";
import { isEmbedded } from "@/utils/frameUtils";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import * as S from "./styles";

const Header = () => {
    const {
        user,
        isAuthenticated,
        isAuthReady
    } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [selectedMenu, setSelectedMenu] = useState("HOME");
    const [keyword, setKeyword] = useState("");
    const [notifications, setNotifications] = useState([]);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [isNotificationBusy, setIsNotificationBusy] = useState(false);
    const [notificationError, setNotificationError] = useState("");

    const notificationRef = useRef(null);

    const hasUnreadNotification = notifications.some(
        item => !item.isRead
    );

    const handleMenuSelect = (key, path) => {
        setSelectedMenu(key);
        navigate(`/${path}`);
    }

    useEffect(() => {
        if (!isAuthReady) return;

        if (!isAuthenticated) {
            setNotifications([]);
            setIsNotificationOpen(false);
            return;
        }

        let cancelled = false;

        const fetchNotifications = async () => {
            try {
                const response = await N.getAllMyNotification();

                if (!cancelled) {
                    setNotifications(response.data ?? []);
                    setNotificationError("");
                }
            } catch (error) {
                if (!cancelled) {
                    setNotificationError("알림을 불러오지 못했습니다.");
                }
            }
        };

        fetchNotifications();

        return () => {
            cancelled = true;
        };
    }, [isAuthReady, isAuthenticated, user?.id, isNotificationOpen]);

    useEffect(() => {
        if (!isNotificationOpen) return;

        const handleOutsideClick = (event) => {
            if (
                notificationRef.current &&
                !notificationRef.current.contains(event.target)
            ) {
                setIsNotificationOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsNotificationOpen(false);
                notificationRef.current
                    ?.querySelector("button")
                    ?.focus();
            }
        };

        document.addEventListener("pointerdown", handleOutsideClick);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isNotificationOpen]);

    useEffect(() => {
        const fetchSelectedMenu = () => {
            if(location.pathname === "/") {
                setSelectedMenu("HOME");
            } else if(location.pathname.startsWith("/dictionary")) {
                setSelectedMenu("DICTIONARY");
            } else if(location.pathname.startsWith("/exam")) {
                setSelectedMenu("EXAM");
            } else if(location.pathname.startsWith("/lab")) {
                setSelectedMenu("LINUXLAB");
            } else if(location.pathname.startsWith("/community")) {
                setSelectedMenu("COMMUNITY");
            } else if(location.pathname.startsWith("/guide")) {
                setSelectedMenu("GUIDE");
            } else {
                setSelectedMenu("");
            }
        };

        fetchSelectedMenu();
    }, [location.pathname]);

    if (isEmbedded()) return null;

    const handleNotificationRead = async (item) => {
        if (isNotificationBusy || item.isRead) return;

        setIsNotificationBusy(true);
        setNotificationError("");

        try {
            await N.readNotification(item.id);

            setNotifications(prev =>
                prev.map(notification =>
                    notification.id === item.id
                        ? { ...notification, isRead: true }
                        : notification
                )
            );
        } catch (error) {
            setNotificationError("알림 읽음 처리에 실패했습니다.");
        } finally {
            setIsNotificationBusy(false);
        }
    };

    const handleNotificationReadAll = async () => {
        if (isNotificationBusy || !hasUnreadNotification) return;

        setIsNotificationBusy(true);
        setNotificationError("");

        try {
            await N.readAllNotifications();

            setNotifications(prev =>
                prev.map(item => ({
                    ...item,
                    isRead: true
                }))
            );
        } catch (error) {
            setNotificationError("알림 읽음 처리에 실패했습니다.");
        } finally {
            setIsNotificationBusy(false);
        }
    }

    const handleSubmit = () => {
        const value = keyword.trim();

        if (!value) return;

        navigate(`/search?keyword=${value}`);
    };

    return (
        <S.Container>
            <S.SubContainer>
                <S.LeftArea>
                    <S.LogoContainer onClick={() => handleMenuSelect(MENU[0].key, MENU[0].path)}>
                        <img src={logo} width={"32px"}/>
                        <S.LogoText className="typo-heading-1">Linub</S.LogoText>
                    </S.LogoContainer>
                    <S.DesktopMenuContainer>
                        {MENU.map((menu) => {
                            const isSelected = selectedMenu === menu.key;
                            return (
                                <S.MenuText
                                    key={menu.key}
                                    className={isSelected ? "typo-title-1" : "typo-content-1"}
                                    $isSelected={isSelected}
                                    onClick={() => handleMenuSelect(menu.key, menu.path)}
                                >
                                    {menu.label}
                                </S.MenuText>
                            );
                        })}
                    </S.DesktopMenuContainer>
                </S.LeftArea>
                <S.RightArea>
                    <S.SearchArea className="search-area">
                        <img src={magnify} />
                        <S.SearchInput
                            type="search"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSubmit();
                                }
                            }}
                        />
                    </S.SearchArea>
                    {
                        isAuthReady && isAuthenticated && (
                            <S.NotificationArea ref={notificationRef}>
                                <S.NotificationButton
                                    type="button"
                                    aria-label="알림"
                                    aria-expanded={isNotificationOpen}
                                    $isOpen={isNotificationOpen}
                                    onClick={() => setIsNotificationOpen(prev => !prev)}
                                >
                                    <img
                                        src={hasUnreadNotification ? bell_active : bell_disabled}
                                        alt=""
                                    />

                                    {hasUnreadNotification && (
                                        <S.NotificationBadge />
                                    )}
                                </S.NotificationButton>

                                {isNotificationOpen && (
                                    <NotificationPanel
                                        notifications={notifications}
                                        onRead={handleNotificationRead}
                                        onReadAll={handleNotificationReadAll}
                                        busy={isNotificationBusy}
                                        error={notificationError}
                                    />
                                )}
                            </S.NotificationArea>
                        )
                    }
                    {isAuthReady && (
                        isAuthenticated ? (
                            <S.ProfileArea onClick={() => navigate("/mypage")}>
                                <ProfileImage
                                    user={user}
                                    size={30}
                                />
                                <S.Nickname className="typo-title-1">
                                    {user?.nickname}
                                </S.Nickname>
                            </S.ProfileArea>
                        ) : (
                            <S.ProfileArea>
                                <Button
                                    size="small"
                                    text="로그인"
                                    variant="secondary"
                                    onClick={() =>
                                        navigate("/login")
                                    }
                                />

                                <Button
                                    size="small"
                                    text="회원가입"
                                    onClick={() =>
                                        navigate("/signup")
                                    }
                                />
                            </S.ProfileArea>
                        )
                    )}
                </S.RightArea>
            </S.SubContainer>
            <S.MobileMenuContainer>
                {MENU.map((menu) => {
                        const isSelected = selectedMenu === menu.key;
                        return (
                            <S.MenuText
                                key={menu.key}
                                className={isSelected ? "typo-title-1" : "typo-content-1"}
                                $isSelected={isSelected}
                                onClick={() => handleMenuSelect(menu.key, menu.path)}
                            >
                                {menu.label}
                            </S.MenuText>
                        );
                    })}
                    <S.SearchArea>
                        <img src={magnify} />
                        <S.SearchInput />
                    </S.SearchArea>
            </S.MobileMenuContainer>
        </S.Container>
    );
}

export default Header;