import * as L from "@/apis/lab";
import CapacitySection from "@/components/labEntry/capacitySection";
import EnvironmentSection from "@/components/labEntry/environmentSection";
import HeaderSection from "@/components/labEntry/headerSection";
import PrecautionSection from "@/components/labEntry/precautionSection";
import SpecSection from "@/components/labEntry/specSection";
import SubmitSection from "@/components/labEntry/submitSection";
import SummarySection from "@/components/labEntry/summarySection";
import { useEffect, useState } from "react";
import * as S from "./styles";

const LabEntry = () => {
    const [selectedEnv, setSelectedEnv] = useState(null);
    const [selectedSpec, setSelectedSpec] = useState(null);
    const [envs, setEnvs] = useState(null);
    const [specs, setSpecs] = useState(null);

    const fetchLabConfig = async () => {
        try {
            const response = await L.getLabConfig();
            setEnvs(response.data.environments);
            setSpecs(response.data.specs);
            setSelectedEnv(
                response.data.environments.find(
                    e => e.key === response.data.defaultEnvironment
                ) ?? null
            );
            setSelectedSpec(
                response.data.specs.find(
                    e => e.key === response.data.defaultSpec
                ) ?? null
            );
            
        } catch (error) {

        }
    }

    useEffect(() => {
        window.scrollTo({top: 0, behavior: "smooth"});
    }, []);

    useEffect(() => {
        fetchLabConfig();
    }, []);

    return (
        <S.Container>
            <S.SubContainer>
                <HeaderSection />
                <CapacitySection />
                <PrecautionSection />
                <EnvironmentSection
                    selectedEnv={selectedEnv}
                    setSelectedEnv={setSelectedEnv}
                    envs={envs}
                />
                <SpecSection
                    selectedSpec={selectedSpec}
                    setSelectedSpec={setSelectedSpec}
                    specs={specs}
                />
                <SummarySection
                    selectedEnv={selectedEnv}
                    selectedSpec={selectedSpec}
                />
                <SubmitSection
                    selectedEnv={selectedEnv}
                    selectedSpec={selectedSpec}
                />
            </S.SubContainer>
        </S.Container>
    );
}

export default LabEntry;