import Button from "@/components/common/button/default";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./styles";

const SubmitSection = ({
    selectedEnv,
    selectedSpec
}) => {
    const navigate = useNavigate();
    const [buttonText, setButtonText] = useState("실습 시작");
    const [isLoading, setIsLoading] = useState(false);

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
                    >{selectedEnv?.distribution} {selectedEnv?.version}</span>
                    <span
                        style={{color: "var(--color-primary)"}}
                    >{selectedSpec?.cpu} Core · {selectedSpec?.memoryMib >= 1024 ? `${selectedSpec?.memoryMib / 1024} GiB` : `${selectedSpec?.memoryMib} MiB`}/{selectedSpec?.diskMib >= 1024 ? `${selectedSpec?.diskMib / 1024} GiB` : `${selectedSpec?.diskMib} MiB`} · 60분</span>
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