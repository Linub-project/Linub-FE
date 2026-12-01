import * as S from "./styles";

const SHORTCUTS = [
    { key: "Tab", label: "자동완성" },
    { key: "↑ ↓", label: "명령어 히스토리 탐색" },
    { key: "← →", label: "커서 이동" },
    { key: "Ctrl+C", label: "명령 중단" },
    { key: "Ctrl+L", label: "화면 지우기" },
    { key: "Ctrl+A", label: "줄의 맨 앞으로 이동" },
    { key: "Ctrl+E", label: "줄의 맨 뒤로 이동" },
    { key: "Ctrl+U", label: "커서 앞 내용 모두 삭제" },
    { key: "Ctrl+K", label: "커서 뒤 내용 모두 삭제" },
    { key: "Ctrl+W", label: "커서 앞 단어 삭제" },
    { key: "Ctrl+R", label: "명령어 히스토리 검색" },
    { key: "Ctrl+Z", label: "프로세스 일시 중지" },
    { key: "Ctrl+D", label: "EOF 전달 또는 셸 종료" },
];

const LabPracticeTip = () => {
    return (
        <S.Container>
            <p
                className="typo-title-1"
                style={{
                    color: "var(--primary-800)",
                    marginBottom: "12px"
                }}
            >
                실습 팁
            </p>

            {SHORTCUTS.map(item => (
                <S.TipItem key={item.key}>
                    <S.Keyboard
                        className="terminal typo-content-3"
                    >{item.key}</S.Keyboard>
                    <S.Label>{item.label}</S.Label>
                </S.TipItem>
            ))}
        </S.Container>
    );
};

export default LabPracticeTip;