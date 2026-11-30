export const ANSI = {
    RESET: "\x1b[0m",
    BOLD: "\x1b[1m",
    BLACK: "\x1b[30m",
    RED: "\x1b[31m",
    GREEN: "\x1b[32m",
    YELLOW: "\x1b[33m",
    BLUE: "\x1b[34m",
    MAGENTA: "\x1b[35m",
    CYAN: "\x1b[36m",
    WHITE: "\x1b[37m",
    GRAY: "\x1b[90m",

    RGB: (r, g, b) => `\x1b[38;2;${r};${g};${b}m`,
    BG_RGB: (r, g, b) => `\x1b[48;2;${r};${g};${b}m`
};