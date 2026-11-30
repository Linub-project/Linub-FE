
import * as S from "./styles";

const EnvironmentSection = ({ selectedEnv, setSelectedEnv, envs }) => {

    const handleEnvironmentClick = (item) => {
        if (!item.enabled) return;
        setSelectedEnv(item);
    };

    if(!envs) {
        return;
    }

    return (
        <S.Container>
            <p className="typo-title-1">
                실습 환경 선택
            </p>

            <S.EnvironmentArea>
                {envs.map((e) => {
                    const isSelected = selectedEnv?.key === e.key;

                    return (
                        <S.EnvironmentItem
                            key={e.key}
                            type="button"
                            disabled={!e.enabled}
                            $isSelected={isSelected}
                            onClick={() => handleEnvironmentClick(e)}
                            aria-pressed={isSelected}
                        >
                            <S.ItemHeader>
                                <S.EnvironmentInfo>
                                    <S.EnvironmentName>
                                        {e.distribution}
                                    </S.EnvironmentName>

                                    <S.Version>
                                        {e.version}
                                    </S.Version>
                                </S.EnvironmentInfo>

                                <S.Status
                                    $enabled={e.enabled}
                                    $isSelected={isSelected}
                                >
                                    {!e.enabled
                                        ? "준비 중"
                                        : isSelected
                                            ? "선택됨"
                                            : "사용 가능"}
                                </S.Status>
                            </S.ItemHeader>

                            <S.ItemDetails>
                                <S.DetailRow>
                                    <S.DetailLabel>
                                        기본 셸
                                    </S.DetailLabel>
                                    <S.DetailValue>
                                        {e.shell}
                                    </S.DetailValue>
                                </S.DetailRow>

                                <S.DetailRow>
                                    <S.DetailLabel>
                                        패키지 구성
                                    </S.DetailLabel>
                                    <S.DetailValue>
                                        {e.packageSet}
                                    </S.DetailValue>
                                </S.DetailRow>
                            </S.ItemDetails>
                        </S.EnvironmentItem>
                    );
                })}
            </S.EnvironmentArea>
        </S.Container>
    );
};

export default EnvironmentSection;
