
import { ANSI } from "@/constants/ansi";
import { FitAddon } from "@xterm/addon-fit";
import { Terminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import { useEffect, useRef } from "react";
import * as S from "./styles";

const LabPracticeTerminal = ({env, spec}) => {
    const terminalRef = useRef(null);

    useEffect(() => {
        const terminal = new Terminal({
            cursorBlink: true,
            cursorStyle: "block",
            fontSize: 14,
            fontFamily: "Consolas, monospace",
            fontWeight: "400",
            fontWeightBold: "700",
            letterSpacing: 0,
            lineHeight: 1.2,
            scrollback: 1000,
            theme: {
                background: "#0F172A",
                foreground: "#E2E8F0",
                cursor: "#FFFFFF",
                cursorAccent: "#0F172A",
                green: "#4ADE80",
                white: "#FFFFFF"
            }
        });

        const fitAddon = new FitAddon();

        terminal.loadAddon(fitAddon);
        terminal.open(terminalRef.current);
        fitAddon.fit();

        terminal.writeln(`${ANSI.BOLD}${ANSI.CYAN}Welcome to Linux Lab${ANSI.RESET}`);
        terminal.writeln(`${ANSI.GRAY}Ubuntu 24.04 LTS${ANSI.RESET}`);
        terminal.writeln("");
        terminal.write(`${ANSI.GREEN}linub@ubuntu${ANSI.RESET}:~$ `);

        const prompt = "\x1b[32mlinub@ubuntu\x1b[0m:~$ ";
        let input = "";
        terminal.write(prompt);
        const inputListener = terminal.onData((data) => {
            // Enter
            if (data === "\r") {
                terminal.write("\r\n");

                if (input.trim()) {
                    terminal.writeln("Command execution is not connected.");
                }

                input = "";
                terminal.write(prompt);
                return;
            }

            // Backspace
            if (data === "\x7f") {
                if (input.length === 0) return;

                input = input.slice(0, -1);
                terminal.write("\b \b");
                return;
            }

            // 일반 문자 입력
            if (!/[\x00-\x1F\x7F]/.test(data)) {
                input += data;
                terminal.write(data);
            }
        });

        const resizeObserver = new ResizeObserver(() => {
            fitAddon.fit();
        });

        resizeObserver.observe(terminalRef.current);

        return () => {
            resizeObserver.disconnect();
            inputListener.dispose();
            terminal.dispose();
        };
    }, []);

    return (
        <S.Container>
            <S.Header>
                <S.Title>터미널</S.Title>
                <S.Status>미연결</S.Status>
            </S.Header>

            <S.TerminalArea>
                <S.TerminalView ref={terminalRef} />
            </S.TerminalArea>
        </S.Container>
    );
};

export default LabPracticeTerminal;
