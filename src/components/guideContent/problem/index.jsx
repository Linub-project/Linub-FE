import * as PS from "../styles";
import * as S from "./styles";

const STEP = [
    {
        key: "문제 작성",
        desc: "객관식 또는 주관식 유형을 선택하고 문제와 보기를 작성합니다."
    },
    {
        key: "정답과 해설 입력",
        desc: "정답을 지정하고 학습자가 문제의 정답과 풀이 과정을 이해할 수 있도록 해설을 작성합니다."
    },
    {
        key: "등록 요청",
        desc: "문제, 정답, 해설 및 출제 범위 등 필수 정보를 확인한 뒤 문제 등록을 요청합니다."
    },
    {
        key: "검토 및 심사",
        desc: "해당 문제의 심사 권한을 보유한 서로 다른 3명의 사용자가 문제의 정확성, 적절성 및 해설의 타당성을 검토합니다."
    },
    {
        key: "심사 결과 확정",
        desc: "심사가 완료되면 심사 결과에 따라 문제의 등록 여부가 결정됩니다. 최종 승인된 문제는 서비스 문제 데이터에 등록됩니다."
    }
];

const CONDITION = [
    "하나의 문제 등록 요청은 심사 권한을 보유한 서로 다른 3명의 사용자가 심사합니다.",
    "자신이 등록 요청한 문제는 직접 심사할 수 없으며, 동일한 문제에 중복으로 심사를 제출할 수 없습니다.",
    "문제와 보기는 명확하게 작성되어야 하며, 정답은 객관적인 근거를 바탕으로 지정되어야 합니다.",
    "해설에는 정답의 근거가 충분히 설명되어야 하며, 필요한 경우 관련 명령어나 개념이 포함되어야 합니다.",
    "기존에 등록된 문제와 지나치게 유사하거나 중복되는 문제는 등록이 제한될 수 있습니다.",
    "타인의 저작물을 무단으로 복제하거나 저작권을 침해하는 문제는 등록할 수 없습니다.",
    "부정확한 정보, 부적절한 표현 또는 필수 정보가 누락된 문제는 반려될 수 있습니다.",
    "심사자는 문제의 정확성, 정답의 타당성, 해설의 적절성 및 중복 여부 등을 종합적으로 검토해야 합니다.",
    "심사자는 개인적인 친분이나 이해관계가 아닌 객관적인 기준을 바탕으로 공정하게 심사해야 합니다.",
    "부정한 방법으로 심사에 참여하거나 심사 결과에 영향을 주는 행위는 금지됩니다.",
    "문제 작성 및 심사 과정에서 운영 정책을 위반하는 경우 해당 기능의 이용이 제한될 수 있습니다."
];

const Problem = () => {
    return (
        <PS.ContentContainer>
            <PS.Section>
                <PS.TitleText>문제 제작과 심사 과정</PS.TitleText>
                <S.StartArea>
                    {
                        STEP.map((item, idx) => (
                            <S.StepItem key={idx}>
                                <S.StepCircle
                                    className="terminal typo-content-3"
                                >{String(idx + 1).padStart(2, "0")}</S.StepCircle>
                                <div
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "12px",
                                        padding: "16px 24px",
                                        border: "1px solid var(--color-border)",
                                        flex: 1
                                    }}
                                >
                                    <p
                                        className="typo-title-1"
                                        style={{color: "var(--color-text-primary)"}}
                                    >{item.key}</p>
                                    <p
                                        className="typo-content-2"
                                        style={{color: "var(--color-text-default)"}}
                                    >{item.desc}</p>
                                </div>
                            </S.StepItem>
                        ))
                    }
                </S.StartArea>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>문제 심사 조건</PS.TitleText>
                <ul
                    className="typo-content-2"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                        paddingLeft: "20px",
                        listStyle: "disc",
                    }}
                >
                    {CONDITION.map((item, idx) => (
                        <li
                            key={idx}
                            style={{color: "var(--color-text-default)"}}
                        >{item}</li>
                    ))}
                </ul>
            </PS.Section>
        </PS.ContentContainer>
    );
}

export default Problem;