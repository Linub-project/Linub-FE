import { LAB_LIMIT } from "./config.js";

export const MESSAGE_TYPE = Object.freeze({
    INPUT: "INPUT", RESIZE: "RESIZE", PING: "PING", READY: "READY",
    PONG: "PONG", ERROR: "ERROR", CLOSED: "CLOSED"
});
const encoder = new TextEncoder();
export const byteLength = text => encoder.encode(text).length;
export const envelope = (type, payload, requestId) => JSON.stringify({
    type, ...(requestId === undefined ? {} : { requestId }),
    ...(payload === undefined ? {} : { payload })
});

export const parseEnvelope = (text) => {
    const message = JSON.parse(text);
    if (!message || typeof message !== "object" || typeof message.type !== "string") {
        throw new Error("Invalid envelope");
    }
    return message;
};

// Iterate Unicode code points, not UTF-16 halves. Also account for JSON escaping
// (e.g. a control character may require 6 bytes in JSON).
export const encodeInputFrames = (data) => {
    const frames = [];
    const overhead = byteLength(envelope(MESSAGE_TYPE.INPUT, { data: "" }));
    let chunk = "", bytes = 0, jsonBytes = overhead;
    for (const char of data) {
        const raw = byteLength(char);
        const escaped = byteLength(JSON.stringify(char)) - 2;
        if (bytes + raw > LAB_LIMIT.INPUT_BYTES || jsonBytes + escaped > LAB_LIMIT.TEXT_BYTES) {
            frames.push(envelope(MESSAGE_TYPE.INPUT, { data: chunk }));
            chunk = ""; bytes = 0; jsonBytes = overhead;
        }
        chunk += char; bytes += raw; jsonBytes += escaped;
    }
    if (chunk) frames.push(envelope(MESSAGE_TYPE.INPUT, { data: chunk }));
    return frames;
};

export const encodeResize = (cols, rows) => {
    if (!Number.isInteger(cols) || !Number.isInteger(rows) || cols < 1 || rows < 1
        || cols > LAB_LIMIT.MAX_COLS || rows > LAB_LIMIT.MAX_ROWS) return null;
    return envelope(MESSAGE_TYPE.RESIZE, { cols, rows });
};
