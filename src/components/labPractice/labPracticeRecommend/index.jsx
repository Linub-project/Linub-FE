import { Chip } from "@/components/common/cardchip/CardChip";
import * as S from "./styles";

const LabPracticeRecommend = () => {
    const latest = ["export", "cd ~/workspace", "ls -ali", "sudo docker",
        "export", "cd ~/workspace", "ls -ali", "sudo docker",
        "export", "cd ~/workspace", "ls -ali", "sudo docker",
        "export", "cd ~/workspace", "ls -ali", "sudo docker",
        "export", "cd ~/workspace", "ls -ali", "sudo docker"
    ]

    return (
        <S.Container>
            <p
                className="typo-title-1"
                style={{color: "var(--color-text-primary)", marginBottom: "12px"}}
            >최근 사용</p>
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
                    latest.map((com, idx) => {
                        return (
                            <Chip key={idx}
                                onClick={() => setKeyword(com)}
                            >{com}</Chip>
                        )
                    })
                }
            </div>
        </S.Container>
    );
}

export default LabPracticeRecommend;