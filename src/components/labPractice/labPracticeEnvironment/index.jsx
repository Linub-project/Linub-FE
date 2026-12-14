import * as L from "@/apis/lab";
import Hr from "@/components/common/layout/hr";
import Progressbar from "@/components/common/progressbar";
import { useEffect, useState } from "react";
import * as S from "./styles";

const formatTime = (seconds) => {
    if (seconds == null) return "--:--";

    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;

    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

const formatSize = (mib) => {
    if (mib == null) return "-";

    return mib >= 1024
        ? `${mib / 1024} GiB`
        : `${mib} MiB`;
};

const LabPracticeEnvironment = ({ session }) => {
    const [config, setConfig] = useState(null);
    const [now, setNow] = useState(Date.now());

    const env = config?.environments.find(
        e => e.label === session?.environmentKey
    );

    const spec = config?.specs.find(
        e => e.label === session?.specKey
    );

    const startedAt = Date.parse(session?.startedAt);
    const expiresAt = Date.parse(session?.expiresAt);

    const hasTimeInfo =
        Number.isFinite(startedAt) &&
        Number.isFinite(expiresAt) &&
        expiresAt > startedAt;

    const totalTime = hasTimeInfo
        ? Math.ceil((expiresAt - startedAt) / 1000)
        : null;

    const remainingTime = hasTimeInfo
        ? Math.min(
            totalTime,
            Math.max(0, Math.ceil((expiresAt - now) / 1000))
        )
        : null;

    const fetchLabConfig = async () => {
        try {
            const response = await L.getLabConfig();
            setConfig(response.data);
        } catch (error) {
            console.error("실습 환경 조회 실패:", error);
        }
    };

    useEffect(() => {
        fetchLabConfig();
    }, []);

    useEffect(() => {
        if (!hasTimeInfo) return;

        setNow(Date.now());

        const timer = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, [hasTimeInfo, expiresAt]);

    return (
        <S.Container>
            <S.Title>실습 환경</S.Title>

            <S.EnvironmentArea>
                <S.Label>배포판</S.Label>
                <S.EnvironmentName>
                    {env
                        ? `${env.distribution} ${env.version}`
                        : "-"}
                </S.EnvironmentName>
            </S.EnvironmentArea>

            <Hr />

            <S.TimeArea>
                <S.InformationRow>
                    <S.Label>남은 시간</S.Label>
                    <S.TimeValue>
                        {formatTime(remainingTime)}
                    </S.TimeValue>
                </S.InformationRow>

                {hasTimeInfo && (
                    <Progressbar
                        min={0}
                        max={totalTime}
                        value={remainingTime}
                    />
                )}

                <S.TotalTime>
                    / {formatTime(totalTime)}
                </S.TotalTime>
            </S.TimeArea>

            <Hr />

            <S.ResourceArea>
                <S.InformationRow>
                    <S.Label>자원 사양</S.Label>
                    <S.Value>
                        {spec?.label ?? "-"}
                    </S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>CPU</S.Label>
                    <S.Value>
                        {spec ? `${spec.cpu} Core` : "-"}
                    </S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>메모리</S.Label>
                    <S.Value>
                        {formatSize(spec?.memoryMib)}
                    </S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>디스크</S.Label>
                    <S.Value>
                        {formatSize(spec?.diskMib)}
                    </S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>PID 제한</S.Label>
                    <S.Value>
                        {spec?.pidsLimit ?? "-"}
                    </S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>기본 셸</S.Label>
                    <S.Value>
                        {env?.shell ?? "-"}
                    </S.Value>
                </S.InformationRow>
            </S.ResourceArea>
        </S.Container>
    );
};

export default LabPracticeEnvironment;