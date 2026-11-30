
import { SPEC } from "@/constants/spec";
import * as S from "./styles";

const SpecSection = ({ spec, setSpec }) => {

    const handleSpecClick = (item) => {
        if (!item.enabled) return;

        setSpec(item.key);
    };

    return (
        <S.Container>
            <p className="typo-title-1">실습 사양 선택</p>

            <S.SpecArea>
                {SPEC.map((e) => {
                    const isSelected = spec === e.key;

                    return (
                        <S.SpecItem
                            key={e.key}
                            type="button"
                            disabled={!e.enabled}
                            $isSelected={isSelected}
                            onClick={() => handleSpecClick(e)}
                            aria-pressed={isSelected}
                        >
                            <S.ItemHeader>
                                <S.SpecName>{e.label}</S.SpecName>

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

                            <S.ResourceArea>
                                <S.ResourceItem>
                                    <S.ResourceLabel>CPU</S.ResourceLabel>
                                    <S.ResourceValue>
                                        {e.cpu} Core
                                    </S.ResourceValue>
                                </S.ResourceItem>

                                <S.ResourceItem>
                                    <S.ResourceLabel>메모리</S.ResourceLabel>
                                    <S.ResourceValue>
                                        {e.memoryMib >= 1024
                                            ? `${e.memoryMib / 1024} GiB`
                                            : `${e.memoryMib} MiB`}
                                    </S.ResourceValue>
                                </S.ResourceItem>

                                <S.ResourceItem>
                                    <S.ResourceLabel>디스크</S.ResourceLabel>
                                    <S.ResourceValue>
                                        {e.diskMib >= 1024
                                            ? `${e.diskMib / 1024} GiB`
                                            : `${e.diskMib} MiB`}
                                    </S.ResourceValue>
                                </S.ResourceItem>

                                <S.ResourceItem>
                                    <S.ResourceLabel>PID 제한</S.ResourceLabel>
                                    <S.ResourceValue>
                                        {e.pidsLimit}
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
