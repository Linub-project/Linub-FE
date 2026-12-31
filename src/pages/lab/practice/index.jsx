import { getErrorMessage } from "@/apis/error";
import * as L from "@/apis/lab";
import LabPracticeDictionary from "@/components/labPractice/labPracticeDictionary";
import LabPracticeEnvironment from "@/components/labPractice/labPracticeEnvironment";
import LabPracticeRecommend from "@/components/labPractice/labPracticeRecommend";
import LabPracticeStatus from "@/components/labPractice/labPracticeStatus";
import LabPracticeTerminal from "@/components/labPractice/labPracticeTerminal";
import LabPracticeTip from "@/components/labPractice/labPracticeTip";
import { useAuth } from "@/contexts/authContext";
import { useToast } from "@/contexts/toastContext";
import useLabSession from "@/hooks/useLabSession";
import { LAB_ROUTES } from "@/lab/config";
import { SESSION_STATUS as STATUS } from "@/lab/status";
import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import * as S from "./styles";

const LabPracticePage = () => {
    const navigate = useNavigate();
    const {showToast} = useToast();
    const { isAuthenticated, isAuthReady } = useAuth();
    const { session, busy, error, refresh } = useLabSession();
    const terminalControlRef = useRef(null);
    const [stopRequested, setStopRequested] = useState(false);
    const [expiredDeadline, setExpiredDeadline] = useState(null);

    const running = session?.status === STATUS.RUNNING;

    const deadline = Date.parse(
        session?.expiresAt ?? session?.endedAt
    );

    const expired =
        running &&
        Number.isFinite(deadline) &&
        (
            expiredDeadline === deadline ||
            Date.now() >= deadline
        );

    const handleCommandClick = (command) => {
        terminalControlRef.current?.insertCommand(command);
    };

    useEffect(() => {
        if (!busy && session?.status === STATUS.IDLE) {
            navigate(LAB_ROUTES.entry, { replace: true });
        }
    }, [busy, session?.status, navigate]);

    useEffect(() => {
        if (!running || !Number.isFinite(deadline)) return;
        const timeout = setTimeout(() => {
            setExpiredDeadline(deadline);
            refresh();
        }, Math.max(0, deadline - Date.now()));

        return () => clearTimeout(timeout);
    }, [running, deadline, refresh]);

    useEffect(() => {
        window.scrollTo({top: 0, behavior: "smooth"});
    }, []);

    if (!isAuthReady) return null;
    if (!isAuthenticated) return <Navigate to="/login" replace />;

    const handleStop = async () => {
        if (stopRequested || !running || expired) return;

        const confirmed = window.confirm(
            "실습을 종료하시겠습니까?\n종료하면 실습 환경과 작업 내용이 모두 삭제됩니다."
        );

        if (!confirmed) return;

        setStopRequested(true);

        try {
            await L.stopLabSession();
        } catch (error) {
            setStopRequested(false);
            showToast(getErrorMessage(error));
        }

        await refresh();
    };

    return (
        <S.Container>
            <S.SubContainer>
                <S.LeftContainer>
                    {running && !busy && !stopRequested && !expired ? (
                        <LabPracticeTerminal
                            ref={terminalControlRef}
                            key={session.containerId ?? session.id}
                            onStop={handleStop}
                        />
                    ) : (
                        <LabPracticeStatus
                            session={session}
                            busy={busy}
                            error={error}
                            expired={expired}
                            stopRequested={stopRequested}
                            onRefresh={refresh}
                            onResume={() => setStopRequested(false)}
                        />
                    )}

                    <LabPracticeRecommend
                        onCommandClick={handleCommandClick}
                    />

                    <LabPracticeDictionary />
                </S.LeftContainer>
                <S.RightContainer>
                    <LabPracticeEnvironment session={session} />
                    <LabPracticeTip />
                </S.RightContainer>
            </S.SubContainer>
        </S.Container>
    );
}

export default LabPracticePage;