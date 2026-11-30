import * as S from "./styles";

const LabPracticeTip = () => {

    return (
        <S.Container>
            <p
                className="typo-title-1"
                style={{color: "var(--primary-800)", marginBottom: "12px"}}
            >실습 팁</p>
            <span>
                <S.Keyboard>Tab</S.Keyboard>
                <S.Label>자동완성</S.Label>
            </span>
            <span>
                <S.Keyboard>↑↓</S.Keyboard>
                <S.Label>명령어 히스토리</S.Label>
            </span>
            <span>
                <S.Keyboard>Ctrl+C</S.Keyboard>
                <S.Label>명령 중단</S.Label>
            </span>
            <span>
                <S.Keyboard>Ctrl+L</S.Keyboard>
                <S.Label>화면 지우기</S.Label>
            </span>
        </S.Container>
    );
}

export default LabPracticeTip;