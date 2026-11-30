import Hr from "@/components/common/layout/hr";
import Progressbar from "@/components/common/progressbar";
import { ENVIRONMENT } from "@/constants/environment";
import { SPEC } from "@/constants/spec";
import * as S from "./styles";

const LabPracticeEnvironment = () => {
    // dummy
    const ENV = ENVIRONMENT[0];
    const SPE = SPEC[0];
    const totalTime = 3600;
    const remainingTime = 2538;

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
                    {ENV.distribution} {ENV.version}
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
                    <S.Value>{SPE.cpu} vCPU</S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>메모리</S.Label>
                    <S.Value>
                        {SPE.memoryMib >= 1024
                            ? `${SPE.memoryMib / 1024} GiB`
                            : `${SPE.memoryMib} MiB`}
                    </S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>디스크</S.Label>
                    <S.Value>{SPE.diskMib} GB</S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>PID 제한</S.Label>
                    <S.Value>{SPE.pidsLimit}</S.Value>
                </S.InformationRow>

                <S.InformationRow>
                    <S.Label>기본 셸</S.Label>
                    <S.Value>{ENV.shell}</S.Value>
                </S.InformationRow>
            </S.ResourceArea>
        </S.Container>
    );
}

export default LabPracticeEnvironment;