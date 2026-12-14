import {
    TERMINAL_PROMPT,
    TERMINAL_MESSAGE
} from "@/components/labPractice/labPracticeTerminal//terminalMessages";

const KEY = {
    ENTER: "\r",
    BACKSPACE: "\x7f",
    BACKSPACE_ALT: "\b"
};

const isPrintable = (data) => {
    return !/[\x00-\x1F\x7F-\x9F]/.test(data);
};

const write = (terminal, data) => {
    return new Promise(resolve => {
        terminal.write(data, resolve);
    });
};

const getLastCell = (line, endColumn) => {
    if (!line) return null;

    for (let col = endColumn - 1; col >= 0; col--) {
        const cell = line.getCell(col);

        if (!cell) continue;

        const width = cell.getWidth();
        const chars = cell.getChars();

        if (width > 0 && chars) {
            return { col, width, chars };
        }
    }

    return null;
};

const getLastInputCell = (terminal) => {
    const buffer = terminal.buffer.active;

    let row = buffer.cursorY;
    let col = Math.min(buffer.cursorX, terminal.cols);

    while (row >= 0) {
        const line = buffer.getLine(buffer.baseY + row);
        const cell = getLastCell(line, col);

        if (cell) {
            return { row, ...cell };
        }

        if (!line?.isWrapped) break;

        row--;
        col = terminal.cols;
    }

    return null;
};

const removeLastInput = async (terminal, input) => {
    if (!input) return input;

    const cell = getLastInputCell(terminal);

    if (!cell || !input.endsWith(cell.chars)) {
        return input;
    }

    const moveCursor = `\x1b[${cell.row + 1};${cell.col + 1}H`;

    const eraseChars = `\x1b[${cell.width}X`;

    await write(terminal, moveCursor + eraseChars);

    return input.slice(0, -cell.chars.length);
};

export const registerTerminalInput = (terminal) => {
    let input = "";
    let disposed = false;
    let queue = Promise.resolve();

    const handleInput = async (data) => {
        switch (data) {
            case KEY.ENTER:
                await write(terminal, "\r\n");

                if (input.trim()) {
                    await write(
                        terminal,
                        TERMINAL_MESSAGE.NOT_CONNECTED + "\r\n"
                    );
                }

                input = "";
                await write(terminal, TERMINAL_PROMPT.PS1);
                break;

            case KEY.BACKSPACE:
            case KEY.BACKSPACE_ALT:
                input = await removeLastInput(terminal, input);
                break;

            default:
                if (isPrintable(data)) {
                    await write(terminal, data);
                    input += data;
                }
                break;
        }
    };

    const listener = terminal.onData((data) => {
        queue = queue
            .then(async () => {
                if (disposed) return;
                await handleInput(data);
            })
            .catch(error => {
                console.error("터미널 입력 처리 실패:", error);
            });
    });

    return () => {
        disposed = true;
        listener.dispose();
    };
};