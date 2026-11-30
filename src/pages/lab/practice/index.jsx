import LabPracticeEnvironment from "@/components/labPractice/labPracticeEnvironment";
import LabPracticeQuick from "@/components/labPractice/labPracticeQuick";
import LabPracticeRecommend from "@/components/labPractice/labPracticeRecommend";
import LabPracticeTerminal from "@/components/labPractice/labPracticeTerminal";
import LabPracticeTip from "@/components/labPractice/labPracticeTip";
import { useAuth } from "@/contexts/authContext";
import { Navigate } from "react-router-dom";
import * as S from "./styles";

const LabPracticePage = () => {
    const {
        isAuthenticated,
        isAuthReady
    } = useAuth();

    if (!isAuthReady) {
        return null;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <S.Container>
            <S.SubContainer>
                <S.LeftContainer>
                    <LabPracticeTerminal />
                    <LabPracticeQuick />
                    <LabPracticeRecommend />
                </S.LeftContainer>
                <S.RightContainer>
                    <LabPracticeEnvironment />
                    <LabPracticeTip />
                </S.RightContainer>
            </S.SubContainer>
        </S.Container>
    );
}

export default LabPracticePage;