import CapacitySection from "@/components/labEntry/capacitySection";
import EnvironmentSection from "@/components/labEntry/environmentSection";
import HeaderSection from "@/components/labEntry/headerSection";
import PrecautionSection from "@/components/labEntry/precautionSection";
import SpecSection from "@/components/labEntry/specSection";
import SummarySection from "@/components/labEntry/summarySection";
import { useState } from "react";
import * as S from "./styles";
import SubmitSection from "./submitSection";

const LabEntry = () => {
    const [env, setEnv] = useState("ubuntu-basic");
    const [spec, setSpec] = useState("basic");

    return (
        <S.Container>
            <S.SubContainer>
                <HeaderSection />
                <CapacitySection />
                <PrecautionSection />
                <EnvironmentSection
                    env={env}
                    setEnv={setEnv}
                />
                <SpecSection
                    spec={spec}
                    setSpec={setSpec}
                />
                <SummarySection
                    env={env}
                    spec={spec}
                />
                <SubmitSection
                    env={env}
                    spec={spec}
                />
            </S.SubContainer>
        </S.Container>
    );
}

export default LabEntry;