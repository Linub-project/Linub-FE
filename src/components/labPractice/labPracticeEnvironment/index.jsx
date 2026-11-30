import * as L from "@/apis/lab";
import Hr from "@/components/common/layout/hr";
import Progressbar from "@/components/common/progressbar";
import { useEffect, useState } from "react";
import * as S from "./styles";

const LabPracticeEnvironment = () => {
    // dummy
    const [env, setEnv] = useState(null);
    const [spec, setSpec] = useState(null);
    const totalTime = 3600;
    const remainingTime = 2538;

    const fetchLabConfig = async () => {
        try {
            const response = await L.getLabConfig();
            setEnv(
                response.data.environments.find(
                    e => e.key === response.data.defaultEnvironment
                ) ?? null
            );
            setSpec(
                response.data.specs.find(
                    e => e.key === response.data.defaultSpec
                ) ?? null
            );
            
        } catch (error) {

        }
    }

    useEffect(() => {
        fetchLabConfig();
    }, []);

    const formatTime = (seconds) => {
        const min = Math.floor(seconds / 60);
        const sec = seconds % 60;

        return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    };

    return (
        <S.Container>
            <S.Title>실습 환경</S.Title>

            <S.EnvironmentArea>
                <S.Label>배포판</S.Label>
                <S.EnvironmentName>
                    {env?.distribution} {env?.version}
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
                <Progressbar
                    min={0}
                    max={totalTime}
                    value={remainingTime}
                />
                <S.TotalTime>/ {formatTime(totalTime)}</S.TotalTime>
            </S.TimeArea>

            <Hr />

            <S.ResourceArea>
                <S.InformationRow>
                    <S.Label>CPU</S.Label>
                    <S.Value>{spec?.cpu} Core</S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>메모리</S.Label>
                    <S.Value>
                        {spec?.memoryMib >= 1024
                            ? `${spec?.memoryMib / 1024} GiB`
                            : `${spec?.memoryMib} MiB`}
                    </S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>디스크</S.Label>
                    <S.Value>{spec?.diskMib} GB</S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>PID 제한</S.Label>
                    <S.Value>{spec?.pidsLimit}</S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>기본 셸</S.Label>
                    <S.Value>{env?.shell}</S.Value>
                </S.InformationRow>
            </S.ResourceArea>
        </S.Container>
    );
}

export default LabPracticeEnvironment;