import { NOTIFICATION_CONFIG } from "@/constants/notificationConfig";
import { DATE_FORMAT, formatDate } from "@/utils/dateFormatter";
import * as S from "./styles";

const NotificationPanel = ({
    notifications = [],
    onRead,
    onReadAll,
    busy = false,
    error = ""
}) => {
    const unreadCount = notifications.filter(
        item => !item.isRead
    ).length;

    const sortedNotifications = [...notifications].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    return (
        <S.Container aria-label="알림">
            <S.Header>
                <S.HeaderTitle>
                    <span className="typo-title-1">알림</span>
                    {
                        unreadCount > 0 && (
                            <S.UnreadCount className="typo-content-3">
                                {unreadCount > 99 ? "99+" : unreadCount}
                            </S.UnreadCount>
                        )
                    }
                </S.HeaderTitle>

                <S.ReadAllButton
                    type="button"
                    className="typo-content-3"
                    disabled={unreadCount === 0 || busy}
                    onClick={onReadAll}
                >모두 읽음</S.ReadAllButton>
            </S.Header>

            {
                error && (
                    <S.ErrorText role="alert">
                        {error}
                    </S.ErrorText>
                )
            }

            <S.NotificationList>
                {
                    sortedNotifications.length === 0 ? (
                        <S.EmptyArea>
                            <span className="typo-title-1">
                                알림이 없어요
                            </span>
                            <span className="typo-content-3">
                                새로운 소식이 있으면 알려드릴게요.
                            </span>
                        </S.EmptyArea>
                    ) : (
                        sortedNotifications.map(item => {
                            const config =
                                NOTIFICATION_CONFIG[item.type] ??
                                NOTIFICATION_CONFIG.DEFAULT;

                            return (
                                <S.NotificationItem
                                    key={item.id}
                                    type="button"
                                    $isRead={item.isRead}
                                    disabled={busy}
                                    onClick={() => onRead(item)}
                                >
                                    <S.NotificationIcon
                                        $color={config.color}
                                        $backgroundColor={config.backgroundColor}
                                        title={config.label}
                                    >
                                        {config.icon}
                                    </S.NotificationIcon>

                                    <S.ContentArea>
                                        <S.Title
                                            className="typo-content-1"
                                            $isRead={item.isRead}
                                        >{item.title}</S.Title>

                                        {
                                            item.content && (
                                                <S.Content className="typo-content-3">
                                                    {item.content}
                                                </S.Content>
                                            )
                                        }

                                        <S.Time
                                            className="typo-content-3"
                                            title={formatDate(
                                                item.createdAt,
                                                DATE_FORMAT.KOREAN_DATE_TIME
                                            )}
                                        >
                                            {formatDate(
                                                item.createdAt,
                                                DATE_FORMAT.SMART_RELATIVE
                                            )}
                                        </S.Time>
                                    </S.ContentArea>

                                    {
                                        !item.isRead && (
                                            <S.UnreadDot aria-label="읽지 않음" />
                                        )
                                    }
                                </S.NotificationItem>
                            );
                        })
                    )
                }
            </S.NotificationList>

            <S.Footer className="typo-content-3">
                알림은 수신일로부터 30일이 지나면 자동으로 삭제됩니다.
            </S.Footer>
        </S.Container>
    );
};

export default NotificationPanel;