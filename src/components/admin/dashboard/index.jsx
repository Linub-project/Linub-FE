import * as A from "@/apis/admin";
import Button from "@/components/common/button/default";
import Input from "@/components/common/input/default";
import { formatTime } from "@/utils/dateFormatter";
import { useEffect, useState } from "react";
import * as S from "./styles";

const AdminDashboard = ({menu}) => {
    const [stat, setStat] = useState({});
    const [lab, setLab] = useState({});
    const [now, setNow] = useState(Date.now());
    const [message, setMessage] = useState("");

    const fetchDashboardStatistics = async () => {
        try {
            const [statResponse, labResponse] = await Promise.all([
                A.getDashboardStatistics(),
                A.getLabStatistics()
            ]);
            setStat(statResponse.data);
            setLab(labResponse.data);
        } catch (error) {

        }
    }

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        fetchDashboardStatistics();
    }, []);

    const handleCopyToClipBoard = async (content) => {
        try {
            await navigator.clipboard.writeText(content);
        } catch (error) {
            alert("컨테이너 아이디 복사 실패");
        }
    }

    const handleSubmit = async () => {
        try {
            const form = {
                message: message
            }
            await A.broadcastMessage(form);
            setMessage("");
        } catch(error) {
        }
    }

    return (
        <S.Container>
            <span
                className="typo-heading-3"
                style={{color: "var(--color-text-primary)"}}
            >{menu?.label}</span>
            <S.Section>
                <span
                    className="typo-title-1"
                    style={{color: "var(--color-text-default)"}}
                >요약</span>
                <S.CardArea>
                    <S.Card>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >전체 사용자</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-text-primary)"}}
                            >{stat.totalUser}</span>
                            <span
                                className="typo-content-3"
                            >명</span>
                        </div>
                    </S.Card>
                    <S.Card>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >활성 사용자</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-text-primary)"}}
                            >{stat.activeUser}</span>
                            <span
                                className="typo-content-3"
                            >명</span>
                        </div>
                    </S.Card>
                    <S.Card>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >휴면 사용자</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-text-primary)"}}
                            >{stat.inactiveUser}</span>
                            <span
                                className="typo-content-3"
                            >명</span>
                        </div>
                    </S.Card>
                    <S.Card>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >탈퇴 사용자</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-text-primary)"}}
                            >{stat.withdrawnUser}</span>
                            <span
                                className="typo-content-3"
                            >명</span>
                        </div>
                    </S.Card>
                    <S.Card>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >활동 금지 사용자</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-text-primary)"}}
                            >{stat.banUser}</span>
                            <span
                                className="typo-content-3"
                            >명</span>
                        </div>
                    </S.Card>
                    <S.Card>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >자격 인증 사용자</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-text-primary)"}}
                            >{stat.certifiedUser}</span>
                            <span
                                className="typo-content-3"
                            >명</span>
                        </div>
                    </S.Card>
                </S.CardArea>
            </S.Section>
            <S.Section>
                <span
                    className="typo-title-1"
                    style={{color: "var(--color-text-default)"}}
                >처리 대기</span>
                <S.CardArea>
                    <S.AttentionCard>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >대기 중인 문제 요청</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-warning)"}}
                            >{stat.problemRequest}</span>
                            <span
                                className="typo-content-3"
                            >명</span>
                        </div>
                    </S.AttentionCard>
                    <S.AttentionCard>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >대기 중인 자격 인증 요청</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-warning)"}}
                            >{stat.certificationRequest}</span>
                            <span
                                className="typo-content-3"
                            >명</span>
                        </div>
                    </S.AttentionCard>
                    <S.AttentionCard>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >대기 중인 문의</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-warning)"}}
                            >{stat.inquiry}</span>
                            <span
                                className="typo-content-3"
                            >명</span>
                        </div>
                    </S.AttentionCard>
                </S.CardArea>
            </S.Section>
            <S.Section>
                <span
                    className="typo-title-1"
                    style={{color: "var(--color-text-default)"}}
                >Lab 사용 현황</span>
                <S.CardArea>
                    <S.Card>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >최대 이용 수</span>
                        <span
                            className="typo-heading-2"
                            style={{color: "var(--color-text-primary)"}}
                        >{lab.max}</span>
                    </S.Card>
                    <S.Card>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >현재 이용 중</span>
                        <span
                            className="typo-heading-2"
                            style={{color: "var(--color-warning)"}}
                        >{lab.current}</span>
                    </S.Card>
                    <S.Card>
                        <span
                            className="typo-title-1"
                            style={{color: "var(--color-text-default)"}}
                        >이용 가능 수</span>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "flex-end",
                                gap: "2px"
                            }}
                        >
                            <span
                                className="typo-heading-2"
                                style={{color: "var(--color-primary)"}}
                            >{lab.available}</span>
                        </div>
                    </S.Card>
                </S.CardArea>
                {
                    lab.labSessionResponses && (
                        <div
                            style={{
                                backgroundColor: "var(--white)",
                                width: "100%",
                                border: "1px solid var(--color-border)",
                                borderRadius: "6px",
                                overflow: "hidden"
                            }}
                        >
                            <table
                                style={{
                                    borderCollapse: "collapse",
                                    width: "100%"
                                }}
                            >
                                <tbody>
                                    <tr>
                                        <th>컨테이너</th>
                                        <th>실습 환경</th>
                                        <th>실습 사양</th>
                                        <th>남은 시간</th>
                                    </tr>
                                    {
                                        lab.labSessionResponses.map((item) => {
                                            const expiresAt = new Date(item.expiresAt).getTime();
                                            const remain = Number.isFinite(expiresAt)
                                                ? Math.max(0, Math.ceil((expiresAt - now) / 1000))
                                                : null;
                                            return (
                                                <tr key={item.id} className="typo-content-1">
                                                    <td onClick={() => handleCopyToClipBoard(item.containerId)}>{item.containerId}</td>
                                                    <td>{item.environmentKey}</td>
                                                    <td>{item.specKey}</td>
                                                    <td>
                                                        {remain !== null ? formatTime(remain) : "-"}
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    }
                                </tbody>
                            </table>
                        </div>
                    )
                }
            </S.Section>
            <S.Section>
                <span
                    className="typo-title-1"
                    style={{color: "var(--color-text-default)"}}
                >전체 메세지 발송</span>
                <div
                    style={{
                        display: "flex",
                        gap: "16px"
                    }}
                >
                    <Input
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="전송할 메세지를 입력하세요.."
                    />
                    <Button
                        text="전송하기"
                        disabled={!message}
                        size="small"
                        onClick={() => handleSubmit()}
                    />
                </div>
            </S.Section>
        </S.Container>
    );
}

export default AdminDashboard;