import Hr from "@/components/common/layout/hr";
import { KEY_TYPE } from "@/constants/keyType";
import { Fragment } from "react";
import * as S from "./styles";

const CONNECT_TYPE = {
    START: "",
    CONCURRENT: "+",
    SEQUENTIAL: "→"
};

const HotkeySection = ({ id, item }) => {
    return (
        <S.Container id={id}>
            <div
                style={{
                    display: "flex",
                    width: "100%",

                }}
            >
                <p
                    className="typo-heading-2"
                    style={{ marginBottom: "6px", flex: 1 }}
                >단축키</p>
                <S.GuideArea className="typo-content-3">
                    <span>+ 동시 입력</span>
                    <span>→ 순차 입력</span>
                </S.GuideArea>
            </div>
            <Hr marginBottom="12px" />

            <S.HotkeyList>
                {item?.data?.hotkeys?.map(hotkey => (
                    <S.HotkeyArea key={hotkey.id}>
                        <S.KeyArea>
                            {[...hotkey.hotkeys]
                                .sort((a, b) => a.sequence - b.sequence)
                                .map(key => (
                                    <Fragment key={key.id}>
                                        {key.connectType !== "START" && (
                                            <S.Connector
                                                $sequential={key.connectType === "SEQUENTIAL"}
                                            >{CONNECT_TYPE[key.connectType]}</S.Connector>
                                        )}
                                        <S.Key>{KEY_TYPE[key.keyType] ?? key.keyType}</S.Key>
                                    </Fragment>
                                ))
                            }
                        </S.KeyArea>
                        <S.Description className="typo-content-1">{hotkey.description}</S.Description>
                    </S.HotkeyArea>
                ))}
            </S.HotkeyList>
        </S.Container>
    );
};

export default HotkeySection;