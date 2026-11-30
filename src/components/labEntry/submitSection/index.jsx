import Button from "@/components/common/button/default";
import { ENVIRONMENT } from "@/constants/environment";
import { SPEC } from "@/constants/spec";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./styles";

const SubmitSection = ({
    env,
    spec
}) => {
    const navigate = useNavigate();
    const [buttonText, setButtonText] = useState("실습 시작");
    const [isLoading, setIsLoading] = useState(false);

    const ENV = ENVIRONMENT.filter(e => e.key === env)[0];
    const SPE = SPEC.filter(s => s.key === spec)[0];

    const handleSubmit = async () => {
        try {
            navigate("/lab/practice");
        } catch (error) {
            
        }
    }

    return (
        <S.Container>
            <S.TopArea>
                <div className="typo-content-3"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        height: "100%"
                    }}
                >
                    <span
                        className="typo-title-1"
                        style={{color: "var(--color-primary)"}}
                    >{ENV.distribution} {ENV.version}</span>
                    <span
                        style={{color: "var(--color-primary)"}}
                    >{SPE.cpu} Core · {SPE.memoryMib >= 1024 ? `${SPE.memoryMib / 1024} GiB` : `${SPE.memoryMib} MiB`}/{SPE.diskMib >= 1024 ? `${SPE.diskMib / 1024} GiB` : `${SPE.diskMib} MiB`} · 60분</span>
                </div>
                <Button
                    text={buttonText}
                    loading={isLoading}
                    loadingText="시험 준비 중"
                    onClick={handleSubmit}
                />
            </S.TopArea>
        </S.Container>
    );
}

export default SubmitSection;