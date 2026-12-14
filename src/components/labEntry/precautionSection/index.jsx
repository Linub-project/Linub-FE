import { LAB_ENTRY_DESCRIPTION } from "@/constants/labEntryDescription";
import * as S from "./styles";

const PrecautionSection = () => {
    return (
        <S.Container>
            <S.PrecautionList>
                <S.PrecautionTitle className="typo-content-2">
                    Linub Lab 이용 안내
                </S.PrecautionTitle>
                {LAB_ENTRY_DESCRIPTION.map((item, idx) => (
                    <S.PrecautionItem key={idx}>
                        <S.PrecautionNumber>
                            {String(idx + 1).padStart(2, "0")}
                        </S.PrecautionNumber>
                        <span className="typo-content-2">
                            {item}
                        </span>
                    </S.PrecautionItem>
                ))}
            </S.PrecautionList>
        </S.Container>
    );
}

export default PrecautionSection;