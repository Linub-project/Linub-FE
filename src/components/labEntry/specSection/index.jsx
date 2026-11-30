
import * as S from "./styles";

const SpecSection = ({ selectedSpec, setSelectedSpec, specs }) => {

    const handleSpecClick = (item) => {
        if (!item.enabled) return;
        setSelectedSpec(item);
    };

    if(!specs) {
        return;
    }

    return (
        <S.Container>
            <p className="typo-title-1">실습 사양 선택</p>

            <S.SpecArea>
                {specs.map((s) => {
                    const isSelected = selectedSpec?.key === s.key;

                    return (
                        <S.SpecItem
                            key={s.key}
                            type="button"
                            disabled={!s.enabled}
                            $isSelected={isSelected}
                            onClick={() => handleSpecClick(s)}
                            aria-pressed={isSelected}
                        >
                            <S.ItemHeader>
                                <S.SpecName>{s.label}</S.SpecName>

                                <S.Status
                                    $enabled={s.enabled}
                                    $isSelected={isSelected}
                                >
                                    {!s.enabled
                                        ? "준비 중"
                                        : isSelected
                                            ? "선택됨"
                                            : "사용 가능"}
                                </S.Status>
                            </S.ItemHeader>

                            <S.ResourceArea>
                                <S.ResourceItem>
                                    <S.ResourceLabel>CPU</S.ResourceLabel>
                                    <S.ResourceValue>
                                        {s.cpu} Core
                                    </S.ResourceValue>
                                </S.ResourceItem>

                                <S.ResourceItem>
                                    <S.ResourceLabel>메모리</S.ResourceLabel>
                                    <S.ResourceValue>
                                        {s.memoryMib >= 1024
                                            ? `${s.memoryMib / 1024} GiB`
                                            : `${s.memoryMib} MiB`}
                                    </S.ResourceValue>
                                </S.ResourceItem>

                                <S.ResourceItem>
                                    <S.ResourceLabel>디스크</S.ResourceLabel>
                                    <S.ResourceValue>
                                        {s.diskMib >= 1024
                                            ? `${s.diskMib / 1024} GiB`
                                            : `${s.diskMib} MiB`}
                                    </S.ResourceValue>
                                </S.ResourceItem>

                                <S.ResourceItem>
                                    <S.ResourceLabel>PID 제한</S.ResourceLabel>
                                    <S.ResourceValue>
                                        {s.pidsLimit}
                                    </S.ResourceValue>
                                </S.ResourceItem>
                            </S.ResourceArea>
                        </S.SpecItem>
                    );
                })}
            </S.SpecArea>
        </S.Container>
    );
};

export default SpecSection;
