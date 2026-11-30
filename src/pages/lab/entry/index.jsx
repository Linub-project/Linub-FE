import Footer from "@/components/common/footer";
import LabEntry from "@/components/labEntry";
import { useAuth } from "@/contexts/authContext";
import { Navigate } from "react-router-dom";
import * as S from "./styles";

const LabEntryPage = () => {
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
            <LabEntry />
            <Footer />
        </S.Container>
    );
}

export default LabEntryPage;