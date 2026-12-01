import Button from "@/components/common/button/default";
import { LAB_STATUS_CONFIG } from "@/constants/labStatusConfig";
import * as S from "./styles";

const LabPracticeStatus = ({
    session,
    busy,
    error,
    expired,
    stopRequested,
    onRefresh,
    onResume
}) => {
    const getStatus = () => {
        if (session?.status === "STOPPING") {
            return "STOPPING";
        }

        if (busy && stopRequested) {
            return "STOPPING";
        }

        if (expired) {
            return "EXPIRED";
        }

        if (busy) {
            return "PROCESSING";
        }

        if (error && !session) {
            return "QUERY_FAILED";
        }

        if (!session) {
            return "LOADING";
        }

        if (session.status === "RUNNING" && stopRequested) {
            return "INTERRUPTED";
        }

        return session.status;
    };

    const status = getStatus();

    const config =
        LAB_STATUS_CONFIG[status] ??
        LAB_STATUS_CONFIG.UNKNOWN;

    return (
        <S.Container>
            <S.Header>
                <S.HeaderTitle>터미널</S.HeaderTitle>
                <S.Status $variant={config.variant}>
                    {config.loading ? "처리 중" : "미연결"}
                </S.Status>
            </S.Header>

            <S.Content>
                {config.loading ? (
                    <S.Spinner aria-hidden="true" />
                ) : (
                    <S.StatusIcon
                        $variant={config.variant}
                        aria-hidden="true"
                    >
                        !
                    </S.StatusIcon>
                )}

                <S.MessageArea role="status">
                    <S.Title>
                        {config.title}
                    </S.Title>

                    <S.Description>
                        {config.description}
                    </S.Description>

                    {config.subDescription && (
                        <S.SubDescription>
                            {config.subDescription}
                        </S.SubDescription>
                    )}
                </S.MessageArea>

                {!busy && (
                    <S.ButtonArea>
                        {status === "INTERRUPTED" && (
                            <Button
                                text="실습 연결 재개"
                                size="medium"
                                onClick={onResume}
                            />
                        )}

                        <Button
                            text="상태 새로고침"
                            variant="secondary"
                            size="small"
                            onClick={onRefresh}
                        />
                    </S.ButtonArea>
                )}
            </S.Content>
        </S.Container>
    );
};

export default LabPracticeStatus;