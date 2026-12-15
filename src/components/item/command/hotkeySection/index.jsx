import Hr from "@/components/common/layout/hr";
import { KEY_TYPE } from "@/constants/keyType";
import { Fragment, useEffect, useState } from "react";
import * as S from "./styles";

const CONNECT_TYPE = {
    START: "",
    CONCURRENT: "+",
    SEQUENTIAL: "→"
};

const HotkeySection = ({ id, item }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hotkeys = item?.data?.hotkeys ?? [];

    useEffect(() => {
        setIsOpen(false);
    }, [item?.id]);

    return (
        <S.Container id={id}>
            <S.Header>
                <p
                    className="typo-heading-2"
                    style={{ marginBottom: "6px", flex: 1 }}
                >단축키</p>
                <S.GuideArea className="typo-content-3">
                    <span>+ 동시 입력</span>
                    <span>→ 순차 입력</span>
                </S.GuideArea>
            </S.Header>
            <Hr marginBottom="12px" />

            {isOpen && (
                <S.HotkeyList>
                    {hotkeys.map(hotkey => (
                        <S.HotkeyArea key={hotkey.id}>
                            <S.KeyArea>
                                {[...hotkey.hotkeys]
                                    .sort((a, b) => a.sequence - b.sequence)
                                    .map(key => (
                                        <Fragment key={key.id}>
                                            {key.connectType !== "START" && (
                                                <S.Connector
                                                    $sequential={key.connectType === "SEQUENTIAL"}
                                                >
                                                    {CONNECT_TYPE[key.connectType]}
                                                </S.Connector>
                                            )}
                                            <S.Key>
                                                {KEY_TYPE[key.keyType] ?? key.keyType}
                                            </S.Key>
                                        </Fragment>
                                    ))
                                }
                            </S.KeyArea>
                            <S.Description className="typo-content-1">
                                {hotkey.description}
                            </S.Description>
                        </S.HotkeyArea>
                    ))}
                </S.HotkeyList>
            )}

            <S.ToggleButton
                type="button"
                className="typo-content-2"
                $isOpen={isOpen}
                aria-expanded={isOpen}
                onClick={() => setIsOpen(prev => !prev)}
            >
                {
                    isOpen
                        ? "단축키 접기"
                        : `전체 단축키 ${hotkeys.length}개 보기`
                }
                <S.ToggleArrow $isOpen={isOpen} />
            </S.ToggleButton>
        </S.Container>
    );
};

export default HotkeySection;