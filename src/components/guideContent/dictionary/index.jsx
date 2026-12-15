import book_enable from "@/assets/icon/icon_book_enable.svg";
import pdf from "@/assets/icon/icon_pdf.svg";
import terminal from "@/assets/icon/icon_terminal.svg";
import Button from "@/components/common/button/default";
import { useNavigate } from "react-router-dom";
import * as PS from "../styles";
import * as S from "./styles";

const TYPE = [
    {
        enableIcon: book_enable,
        title: "개념 사전",
        description: "네트워크, 파일시스템, 프로세스, 사용자·권한 등 핵심 원리를 설명합니다.",
    },
    {
        enableIcon: terminal,
        title: "명령어 사전",
        description: "명령어의 용도와 주요 옵션, 인수 및 사용법을 확인합니다.",
    },
    {
        enableIcon: pdf,
        title: "파일 사전",
        description: "주요 시스템 파일과 디렉터리의 역할을 학습합니다.",
    },
];

const RECOMMEND = [
    {
        key: "파일 권한 개념 확인",
        desc: "소유자, 그룹, 기타 사용자의 읽기·쓰기·실행 권한을 이해합니다."
    },
    {
        key: "chmod 명령어 학습",
        desc: "심볼릭 모드와 8진수 권한 표현을 확인합니다."
    },
    {
        key: "연관 명령어 확인",
        desc: "chown과 chgrp를 함께 살펴봅니다."
    },
    {
        key: "관련 문제풀이",
        desc: "자유 모드에서 권한 관련 문제로 이해도를 확인합니다."
    },
];

const COMPARE = [
    {
        title: "자유로운 비교 대상 선택",
        description: "개념, 명령어, 파일 사전의 종류에 관계없이 두 사전을 선택하여 비교할 수 있습니다."
    },
    {
        title: "다양한 비교 진입 경로",
        description: "사전 목록, 검색 결과, 사전 상세 페이지 등에서 비교할 대상을 선택할 수 있습니다."
    },
    {
        title: "나란히 보는 사전 콘텐츠",
        description: "두 사전의 상세 콘텐츠를 하나의 화면에서 확인하며 각각의 특징과 사용 방법을 비교할 수 있습니다."
    },
    {
        title: "상세 비교 설명",
        description: "비교 설명이 등록된 사전 조합의 경우, 비교 화면 하단에서 두 사전의 공통점과 차이점 등에 대한 추가 설명을 확인할 수 있습니다."
    }
];

const Dictionary = () => {
    const navigate = useNavigate();
    return (
        <PS.ContentContainer>
            <PS.Section>
                <PS.TitleText>사전 종류</PS.TitleText>
                <S.TypeArea>
                    {
                        TYPE.map((item, idx) => (
                            <S.TypeItem key={idx}>
                                <PS.Icon src={item.enableIcon}/>
                                <span
                                    className="typo-heading-3"
                                    style={{
                                        margin: "8px 0"
                                    }}
                                >{item.title}</span>
                                <span
                                    className="typo-content-2"
                                    style={{
                                        color: "var(--color-text-default)"
                                    }}
                                >{item.description}</span>
                            </S.TypeItem>
                        ))
                    }
                </S.TypeArea>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>사전 비교</PS.TitleText>
                <PS.ContentText>
                    서로 비슷하거나 연관된 사전을 하나의 화면에서 비교해 보세요.
                    각 사전의 특징과 차이점을 파악하고 개념에 대한 이해를 높일 수 있습니다.
                </PS.ContentText>
                <S.CompareArea>
                    {
                        COMPARE.map((item, idx) => (
                            <S.CompareItem key={idx}>
                                <span
                                    className="typo-title-1"
                                    style={{color: "var(--color-text-primary)"}}
                                >{item.title}</span>
                                <span
                                    className="typo-content-2"
                                    style={{color: "var(--color-text-default)"}}
                                >{item.description}</span>
                            </S.CompareItem>
                        ))
                    }
                </S.CompareArea>
                <span
                    className="typo-content-3"
                    style={{color: "var(--color-text-label)"}}
                >별도의 비교 설명이 등록되어 있지 않은 경우에도 두 사전의 상세 콘텐츠를 비교할 수 있습니다.</span>
            </PS.Section>
            <PS.Section>
                <PS.TitleText>추천하는 사전 활용 방법</PS.TitleText>
                <PS.ContentText>파일 권한을 공부하는 경우 다음처럼 연관 콘텐츠를 연결해 보세요.</PS.ContentText>
                <S.StartArea>
                    {
                        RECOMMEND.map((item, idx) => (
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
            <Button
                text="사전으로 이동"
                onClick={() => navigate("/dictionary")}
            />
        </PS.ContentContainer>
    );
}

export default Dictionary;