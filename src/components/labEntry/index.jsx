import EnvironmentSection from "@/components/labEntry/environmentSection";
import HeaderSection from "@/components/labEntry/headerSection";
import SpecSection from "@/components/labEntry/specSection";
import { LAB_ENTRY_DESCRIPTION } from "@/constants/labEntryDescription";
import { useState } from "react";
import * as S from "./styles";

const LabEntry = () => {
    const [env, setEnv] = useState("ubuntu-basic");
    const [spec, setSpec] = useState("basic");

    return (
        <S.Container>
            <S.SubContainer>
                <HeaderSection />
                <EnvironmentSection
                    env={env}
                    setEnv={setEnv}
                />
                <SpecSection
                    spec={spec}
                    setSpec={setSpec}
                />
                <S.PrecautionList>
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
            </S.SubContainer>
        </S.Container>
    );
}

export default LabEntry;