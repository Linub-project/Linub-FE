import terminal from "@/assets/icon/icon_terminal.svg";
import Button from "@/components/common/button/default/index.jsx";
import { TERMINAL_MESSAGE } from "@/components/labPractice/labPracticeTerminal/terminalMessages.js";
import useTerminal from "@/hooks/useTerminal.js";
import { CONNECTION_LABEL, CONNECTION_STATUS as STATUS } from "@/lab/status.js";
import { forwardRef, useImperativeHandle } from "react";
import * as S from "./styles";

const LabPracticeTerminal = forwardRef(({ onStop }, ref) => {
    const { terminalRef, connectionStatus, notice, reconnect, clear, insertCommand } = useTerminal();

    useImperativeHandle(ref, () => ({
        insertCommand
    }), [insertCommand]);
    
    return (
        <S.Container>
            <S.Header>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px"
                    }}
                >
                    <img src={terminal} width="16px" height="16px" style={{marginRight: ""}} />
                    <S.Title>Linux Lab</S.Title>
                </div>
                <S.Actions>
                    <S.Status
                        $connected={connectionStatus === STATUS.CONNECTED}
                    >{CONNECTION_LABEL[connectionStatus]}</S.Status>
                    {(connectionStatus === STATUS.ERROR ||
                        connectionStatus === STATUS.DISCONNECTED) && (
                        <Button
                            text="다시 연결"
                            size="small"
                            variant="primary"
                            onClick={reconnect}
                        />
                    )}
                    <Button
                        text="실습 종료"
                        size="small"
                        variant="quinary"
                        onClick={onStop}
                    />
                </S.Actions>
            </S.Header>
            {notice && <S.Notice role="status">{notice}</S.Notice>}
            {connectionStatus === STATUS.RECONNECTING && <S.Notice>{TERMINAL_MESSAGE.RECONNECT}</S.Notice>}
            <S.TerminalArea>
                <S.TerminalView ref={terminalRef} />
            </S.TerminalArea>
            <S.QuickArea>
                <span
                    className="typo-title-2"
                    style={{
                        color: "var(--neutral-600)",
                        padding: "2px 6px",
                        marginRight: "8px"
                    }}
                >빠른 실행</span>
                <S.QuickChip
                    className="typo-content-3"
                    onClick={clear}
                >clear</S.QuickChip>
                <S.QuickChip
                    className="typo-content-3"
                    onClick={clear}
                >ls</S.QuickChip>
                <S.QuickChip
                    className="typo-content-3"
                    onClick={clear}
                >history</S.QuickChip>
                <S.QuickChip
                    className="typo-content-3"
                    onClick={clear}
                >cd ~</S.QuickChip>
            </S.QuickArea>
        </S.Container>
    );
});
export default LabPracticeTerminal;
