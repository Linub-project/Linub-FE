import * as L from "@/apis/lab";
import Button from "@/components/common/button/default";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as S from "./styles";
import { useToast } from "@/contexts/toastContext";
import { getErrorMessage } from "@/apis/error";

const SubmitSection = ({
    selectedEnv,
    selectedSpec
}) => {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async () => {
        if (isLoading) return;

        if (!selectedEnv?.enabled || !selectedSpec?.enabled) {
            return;
        }

        setIsLoading(true);

        try {
            const response = await L.startLabSession({
                environment: selectedEnv.key,
                spec: selectedSpec.key
            });

            if (response.data.status === "RUNNING") {
                navigate("/lab/practice");
            }
        } catch (error) {
            showToast(getErrorMessage(error));
        } finally {
            setIsLoading(false);
        }
    };

    const formatSize = (mib) => {
        if (mib == null) return "-";

        return mib >= 1024
            ? `${mib / 1024} GiB`
            : `${mib} MiB`;
    };

    return (
        <S.Container>
            <S.TopArea>
                <div
                    className="typo-content-3"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        height: "100%"
                    }}
                >
                    <span
                        className="typo-title-1"
                        style={{ color: "var(--color-primary)" }}
                    >
                        {selectedEnv?.distribution} {selectedEnv?.version}
                    </span>

                    <span
                        style={{ color: "var(--color-primary)" }}
                    >
                        {selectedSpec?.cpu} Core
                        {" · "}
                        {formatSize(selectedSpec?.memoryMib)}
                        {"/"}
                        {formatSize(selectedSpec?.diskMib)}
                    </span>
                </div>

                <Button
                    text="실습 시작"
                    loading={isLoading}
                    loadingText="실습 환경 준비 중"
                    disabled={
                        isLoading ||
                        !selectedEnv?.enabled ||
                        !selectedSpec?.enabled
                    }
                    onClick={handleSubmit}
                />
            </S.TopArea>
        </S.Container>
    );
}

export default SubmitSection;