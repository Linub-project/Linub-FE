
import { SPEC } from "@/constants/spec";
import * as S from "./styles";

const SpecSection = ({ spec, setSpec }) => {

    const handleSpecClick = (item) => {
        if (!item.enabled) return;

        setSpec(item.key);
    };

    return (
        <S.Container>
            <p
                className="typo-title-1"
                style={{ color: "var(--color-text-primary)" }}
            >
                실습 사양 선택
            </p>

            <S.SpecArea>
                {SPEC.map((e) => {
                    const isSelected = spec === e.key;

                    return (
                        <S.SpecItem
                            key={e.key}
                            disabled={!e.enabled}
                            onClick={() => handleSpecClick(e)}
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
                                {e.label}
                            </p>

                            <p
                                className="typo-content-1"
                                style={{
                                    textAlign: "left",
                                    color: "var(--color-text-default)"
                                }}
                            >
                                CPU {e.cpu} Core / RAM {e.memoryMib} MiB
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
                                        CPU
                                    </span>
                                    <span
                                        className="typo-content-3"
                                        style={{ color: "var(--color-text-default)" }}
                                    >
                                        {e.cpu} Core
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
                                        RAM
                                    </span>
                                    <span
                                        className="typo-content-3"
                                        style={{ color: "var(--color-text-default)" }}
                                    >
                                        {e.memoryMib >= 1024
                                            ? `${e.memoryMib / 1024} GiB`
                                            : `${e.memoryMib} MiB`}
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
                                        PIDs
                                    </span>
                                    <span
                                        className="typo-content-3"
                                        style={{ color: "var(--color-text-default)" }}
                                    >
                                        {e.pidsLimit}
                                    </span>
                                </div>
                            </div>
                        </S.SpecItem>
                    );
                })}
            </S.SpecArea>
        </S.Container>
    );
};

export default SpecSection;
