import { Chip } from "@/components/common/cardchip/CardChip";
import { getRandomCommand } from "@/utils/commandUtil";
import { useState } from "react";
import * as S from "./styles";

const LabPracticeRecommend = ({ onCommandClick }) => {
    const [randomCommand, setRandomCommand] = useState(
        () => getRandomCommand(16)
    );

    const handleRefresh = () => {
        setRandomCommand(getRandomCommand(16));
    };

    return (
        <S.Container>
            <S.Header>
                <p className="typo-title-1">
                    추천 명령어
                </p>

                <S.RefreshButton
                    type="button"
                    onClick={handleRefresh}
                >
                    새로고침
                </S.RefreshButton>
            </S.Header>

            <S.Description>
                명령어를 클릭하면 터미널에 입력됩니다.
            </S.Description>

            <S.CommandArea>
                {randomCommand.map((com, idx) => (
                    <S.CommandButton
                        key={`${com}-${idx}`}
                        type="button"
                        onClick={() => onCommandClick?.(com)}
                        title={`${com} 입력`}
                    >
                        <Chip>{com}</Chip>
                    </S.CommandButton>
                ))}
            </S.CommandArea>
        </S.Container>
    );
}

export default LabPracticeRecommend;