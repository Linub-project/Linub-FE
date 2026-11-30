
import { ENVIRONMENT } from "@/constants/environment";
import * as S from "./styles";

const EnvironmentSection = ({ env, setEnv }) => {

    const handleEnvironmentClick = (item) => {
        if (!item.enabled) return;

        setEnv(item.key);
    };

    return (
        <S.Container>
            <p
                className="typo-title-1"
                style={{ color: "var(--color-text-primary)" }}
            >실습 환경 선택</p>

            <S.EnvironmentArea>
                {ENVIRONMENT.map((e) => {
                    const isSelected = env === e.key;

                    return (
                        <S.EnvironmentItem
                            key={e.key}
                            disabled={!e.enabled}
                            onClick={() => handleEnvironmentClick(e)}
                            $isSelected={isSelected}
                            style={{
                                cursor: e.enabled ? "pointer" : "not-allowed",
                                opacity: e.enabled ? 1 : 0.6
                            }}
                        >
                            <span
                                className="typo-content-4"
                                style={{
                                    display: "inline-block",
                                    width: "fit-content",
                                    padding: "4px 8px",
                                    marginBottom: "8px",
                                    borderRadius: "4px",
                                    color: e.enabled
                                        ? "var(--color-primary)"
                                        : "var(--color-text-default)",
                                    backgroundColor: e.enabled
                                        ? "var(--color-primary-bg)"
                                        : "var(--color-bg-subtle)"
                                }}
                            >
                                {e.enabled ? "사용 가능" : "준비 중"}
                            </span>

                            <p
                                className="typo-title-1"
                                style={{ textAlign: "left" }}
                            >
                                {e.distribution}
                            </p>

                            <p
                                className="typo-content-1"
                                style={{
                                    textAlign: "left",
                                    color: "var(--color-text-default)"
                                }}
                            >
                                {e.distribution} {e.version}
                            </p>

                            <div
                                style={{
                                    display: "flex",
                                    gap: "16px",
                                    marginTop: "auto",
                                    width: "100%",
                                    flexWrap: "wrap"
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "4px",
                                        width: "fit-content",
                                        whiteSpace: "nowrap"
                                    }}
                                >
                                    <span
                                        className="typo-content-3"
                                        style={{ color: "var(--color-text-label)" }}
                                    >
                                        Shell
                                    </span>
                                    <span
                                        className="typo-content-3"
                                        style={{ color: "var(--color-text-default)" }}
                                    >
                                        {e.shell}
                                    </span>
                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "4px",
                                        whiteSpace: "nowrap"
                                    }}
                                >
                                    <span
                                        className="typo-content-3"
                                        style={{ color: "var(--color-text-label)" }}
                                    >
                                        Package
                                    </span>
                                    <span
                                        className="typo-content-3"
                                        style={{ color: "var(--color-text-default)" }}
                                    >
                                        {e.packageSet}
                                    </span>
                                </div>
                            </div>
                        </S.EnvironmentItem>
                    );
                })}
            </S.EnvironmentArea>
        </S.Container>
    );
};

export default EnvironmentSection;
