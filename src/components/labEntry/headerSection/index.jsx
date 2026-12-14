import * as S from "./styles";

const HeaderSection = () => {
    return (
        <S.Container>
            <p
                className="typo-heading-1"
                style={{color: "var(--color-text-primary)"}}
            >Linux Lab</p>
            <p
                className="typo-content-1"
                style={{color: "var(--color-text-default)"}}
            >별도의 설치 없이 브라우저에서 Linux 환경을 실습해보세요.</p>
        </S.Container>
    );
}

export default HeaderSection;