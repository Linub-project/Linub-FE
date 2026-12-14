import { TERMINAL_CONFIG } from "@/components/labPractice/labPracticeTerminal//terminalConfig.js";
import { FitAddon } from "@xterm/addon-fit";
import { Terminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";

export const createTerminal = element => {
    const terminal = new Terminal(TERMINAL_CONFIG);
    const fitAddon = new FitAddon();
    try {
        terminal.loadAddon(fitAddon);
        terminal.open(element);
        return { terminal, fitAddon };
    } catch (error) {
        terminal.dispose();
        throw error;
    }
};
