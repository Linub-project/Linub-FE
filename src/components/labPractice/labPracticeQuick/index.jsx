import { Chip } from "@/components/common/cardchip/CardChip";
import * as S from "./styles";

const LabPracticeQuick = () => {
    const quick = [
        "clear",
        "ls -a",
        "cd ~",
        "history"
    ]

    return (
        <S.Container>
            <p
                className="typo-title-1"
                style={{color: "var(--color-text-primary)", marginBottom: "12px"}}
            >빠른 도구</p>
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    width: "100%",
                    minWidth: "24px"
                }}
            >
                {
                    quick.map((tool, idx) => {
                        return (
                            <Chip key={idx}
                                style={{backgroundColor: "var(--color-bg)"}}
                                onClick={() => setKeyword(tool)}
                            >{tool}</Chip>
                        )
                    })
                }
            </div>
        </S.Container>
    );
}

export default LabPracticeQuick;