import Hr from "@/components/common/layout/hr";
import * as S from "./styles";
import { ENVIRONMENT } from "@/constants/environment";
import { SPEC } from "@/constants/spec";

const SummarySection = ({
    env,
    spec
}) => {

    const ENV = ENVIRONMENT.filter(e => e.key === env)[0];
    const SPE = SPEC.filter(s => s.key === spec)[0];

    return (
        <S.Container>
            <S.ChecklistArea>
                <p className="typo-title-1"
                    style={{padding: "12px 16px"}}
                >선택한 실습 환경</p>
                <Hr />
                <S.ChecklistList>
                    <S.ChecklistItem>
                        <S.LabelTitle
                            className="typo-title-1"
                            style={{color: "var(--color-text-primary)"}}
                        >환경 정보</S.LabelTitle>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>리눅스 배포판</S.LabelTitle>
                        <S.LabelValue>{ENV.distribution}</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>배포판 버전</S.LabelTitle>
                        <S.LabelValue>{ENV.version}</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>기본 셸</S.LabelTitle>
                        <S.LabelValue>{ENV.shell}</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>패키지 구성</S.LabelTitle>
                        <S.LabelValue>{ENV.packageSet}</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle
                            className="typo-title-1"
                            style={{color: "var(--color-text-primary)"}}
                        >자원 사양</S.LabelTitle>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>사양 등급</S.LabelTitle>
                        <S.LabelValue>{SPE.label}</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>CPU</S.LabelTitle>
                        <S.LabelValue>{SPE.cpu} Core</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>메모리</S.LabelTitle>
                        <S.LabelValue>{SPE.memoryMib >= 1024 ? `${SPE.memoryMib / 1024} GiB` : `${SPE.memoryMib} MiB`}</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>디스크</S.LabelTitle>
                        <S.LabelValue>{SPE.diskMib >= 1024 ? `${SPE.diskMib / 1024} GiB` : `${SPE.diskMib} MiB`}</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>PID 제한</S.LabelTitle>
                        <S.LabelValue>{SPE.pidsLimit}</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle
                            className="typo-title-1"
                            style={{color: "var(--color-text-primary)"}}
                        >이용 조건</S.LabelTitle>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>최대 실습 시간</S.LabelTitle>
                        <S.LabelValue>60분</S.LabelValue>
                    </S.ChecklistItem>
                    <S.ChecklistItem>
                        <S.LabelTitle>유휴 시간 제한</S.LabelTitle>
                        <S.LabelValue>15분</S.LabelValue>
                    </S.ChecklistItem>
                </S.ChecklistList>
            </S.ChecklistArea>
        </S.Container>
    );
}

export default SummarySection;