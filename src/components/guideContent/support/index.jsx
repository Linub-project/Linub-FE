import Button from "@/components/common/button/default";
import { useNavigate } from "react-router-dom";
import * as PS from "../styles";
import * as S from "./styles";

const STEP = [
    {
        key: "문의 작성",
        desc: "문의 유형을 선택하고 이메일, 비밀번호 및 문의 내용을 입력합니다.",
    },
    {
        key: "문의 접수",
        desc: "문의가 접수되면 입력한 이메일 주소로 문의 아이디와 접수 안내가 발송됩니다.",
    },
    {
        key: "관리자 답변",
        desc: "관리자가 문의 내용을 확인하고 답변을 등록하면 이메일로 알림이 발송됩니다.",
    },
    {
        key: "답변 확인",
        desc: "문의 아이디와 작성 시 설정한 비밀번호를 입력하여 답변을 확인합니다.",
    },
];

const STATUS = [
    {
        label: "답변 대기",
        desc: "문의가 접수되어 관리자 답변을 기다리고 있는 상태입니다.",
    },
    {
        label: "답변 완료",
        desc: "관리자 답변이 등록되어 확인할 수 있는 상태입니다.",
    },
];

const NOTICE = [
    "모든 문의는 비공개로 등록되며, 작성자와 관리자만 확인할 수 있습니다.",
    "회원가입 없이 문의를 등록하고 조회할 수 있습니다.",
    "문의 아이디와 비밀번호는 반드시 보관해 주세요. 비밀번호는 이메일로 발송되지 않습니다.",
    "하나의 문의에는 관리자 답변이 한 번만 등록되며, 추가 문의는 새롭게 작성해야 합니다.",
    "정확한 답변을 위해 문의 내용을 구체적으로 작성해 주세요.",
    "주민등록번호, 계정 비밀번호 등 민감한 개인정보는 포함하지 마세요.",
    "문의 내용과 처리 결과는 고객지원 서비스 운영 및 답변 제공을 위해 사용됩니다.",
];

const PrivateSupport = () => {
    const navigate = useNavigate();
    
    return (
        <PS.ContentContainer>
            <PS.Section>
                <PS.TitleText>비공개 문의란?</PS.TitleText>
                <PS.ContentText>
                    비공개 문의는 Linub 이용 중 발생한 불편 사항이나
                    궁금한 점을 관리자에게 직접 전달할 수 있는 기능입니다.
                    회원가입 없이 이용할 수 있으며, 모든 문의와 답변은
                    작성자와 관리자만 확인할 수 있습니다.
                </PS.ContentText>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>문의하기 이용 방법</PS.TitleText>
                <S.StartArea>
                    {STEP.map((item, idx) => (
                        <S.StepItem key={idx}>
                            <S.StepCircle className="terminal typo-content-3">
                                {String(idx + 1).padStart(2, "0")}
                            </S.StepCircle>
                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "12px",
                                    padding: "16px 24px",
                                    border: "1px solid var(--color-border)",
                                    flex: 1,
                                }}
                            >
                                <p
                                    className="typo-title-1"
                                    style={{
                                        color: "var(--color-text-primary)",
                                    }}
                                >{item.key}</p>
                                <p
                                    className="typo-content-2"
                                    style={{
                                        color: "var(--color-text-default)",
                                    }}
                                >{item.desc}</p>
                            </div>
                        </S.StepItem>
                    ))}
                </S.StartArea>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>문의 처리 상태</PS.TitleText>
                <table>
                    <colgroup>
                        <col width="25%" />
                        <col width="75%" />
                    </colgroup>
                    <thead>
                        <tr>
                            <th>상태</th>
                            <th>설명</th>
                        </tr>
                    </thead>
                    <tbody>
                        {STATUS.map((item) => (
                            <tr key={item.label}>
                                <S.Td>{item.label}</S.Td>
                                <S.Td>{item.desc}</S.Td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>이용 시 주의사항</PS.TitleText>
                <ul
                    className="typo-content-2"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                        paddingLeft: "20px",
                        listStyle: "disc",
                        color: "var(--color-text-default)",
                    }}
                >
                    {NOTICE.map((item, idx) => (
                        <li key={idx}>{item}</li>
                    ))}
                </ul>
            </PS.Section>
            <Button
                text="문의하기로 이동"
                onClick={() => navigate("/support")}
            />
        </PS.ContentContainer>
    );
};

export default PrivateSupport;