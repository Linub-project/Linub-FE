import * as L from "@/apis/lab";
import { createTerminal } from "@/components/labPractice/labPracticeTerminal/terminalFactory.js";
import { registerTerminalResize } from "@/components/labPractice/labPracticeTerminal/terminalResize.js";
import { CONNECTION_STATUS as S } from "@/lab/status.js";
import { createLabConnection } from "@/lab/terminalConnection.js";
import { useCallback, useEffect, useRef, useState } from "react";

export default function useTerminal() {
    const terminalRef = useRef(null);
    const connectionRef = useRef(null);
    const terminalInstance = useRef(null);

    const [connectionStatus, setConnectionStatus] = useState(S.DISCONNECTED);
    const [notice, setNotice] = useState("");

    useEffect(() => {
        const element = terminalRef.current;

        if (!element) return;

        let terminal, resize, input, connection, kickoff;
        let alive = true;

        try {
            const created = createTerminal(element);

            terminal = created.terminal;
            terminalInstance.current = terminal;

            let needsReset = false;

            connection = createLabConnection({
                api: L,

                onStatus: status => {
                    if (!alive) return;

                    terminal.options.disableStdin = status !== S.CONNECTED;

                    if (status === S.CONNECTING || status === S.RECONNECTING) {
                        needsReset = true;
                    }

                    setConnectionStatus(status);
                },

                onNotice: message => {
                    if (alive) {
                        setNotice(message);
                    }
                },

                onOutput: bytes => {
                    if (!alive) return;

                    if (needsReset) {
                        terminal.write("\x1bc");
                        needsReset = false;
                    }

                    terminal.write(bytes);
                },

                onReady: () => {
                    if (!alive) return;

                    if (needsReset) {
                        terminal.write("\x1bc");
                        needsReset = false;
                    }

                    resize.sync();
                    terminal.focus();
                }
            });

            connectionRef.current = connection;

            resize = registerTerminalResize({
                terminal,
                fitAddon: created.fitAddon,
                element,
                sendResize: connection.sendResize
            });

            input = terminal.onData(connection.sendInput);

            kickoff = setTimeout(connection.connect, 0);

        } catch {
            setNotice("터미널 초기화에 실패했습니다. 페이지를 새로고침해 주세요.");
            setConnectionStatus(S.ERROR);
        }

        return () => {
            alive = false;

            clearTimeout(kickoff);

            input?.dispose();
            resize?.dispose();
            connection?.disconnect();
            terminal?.dispose();

            connectionRef.current = null;
            terminalInstance.current = null;
        };
    }, []);

    const reconnect = useCallback(() => {
        connectionRef.current?.connect();
    }, []);

    const disconnect = useCallback(() => {
        connectionRef.current?.disconnect();
    }, []);

    const clear = useCallback(() => {
        terminalInstance.current?.clear();
    }, []);

    const insertCommand = useCallback((command) => {
        const terminal = terminalInstance.current;

        if (!terminal || terminal.options.disableStdin) {
            return false;
        }

        if (typeof command !== "string" || !command.trim()) {
            return false;
        }

        if (/[\x00-\x1F\x7F-\x9F]/.test(command)) {
            return false;
        }

        terminal.paste(command);
        terminal.focus();

        return true;
    }, []);

    return {
        terminalRef,
        connectionStatus,
        notice,
        reconnect,
        disconnect,
        clear,
        insertCommand
    };
}