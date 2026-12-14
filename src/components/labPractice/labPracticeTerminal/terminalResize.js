import { LAB_CLIENT, LAB_LIMIT } from "@/lab/config.js";

export const registerTerminalResize = ({ terminal, fitAddon, element, sendResize }) => {
    let timer;
    const fit = () => {
        if (!element.clientWidth || !element.clientHeight) return;
        const dimensions = fitAddon.proposeDimensions();
        if (!dimensions || !Number.isFinite(dimensions.cols) || !Number.isFinite(dimensions.rows)) return;
        const cols = Math.min(LAB_LIMIT.MAX_COLS, Math.max(1, dimensions.cols));
        const rows = Math.min(LAB_LIMIT.MAX_ROWS, Math.max(1, dimensions.rows));
        if (cols !== terminal.cols || rows !== terminal.rows) terminal.resize(cols, rows);
    };
    const onResize = terminal.onResize(({ cols, rows }) => {
        clearTimeout(timer);
        timer = setTimeout(() => sendResize(cols, rows), LAB_CLIENT.RESIZE_DEBOUNCE_MS);
    });
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    fit();
    return {
        sync: () => {
            fit(); clearTimeout(timer);
            sendResize(terminal.cols, terminal.rows);
        },
        dispose: () => { clearTimeout(timer); observer.disconnect(); onResize.dispose(); }
    };
};
