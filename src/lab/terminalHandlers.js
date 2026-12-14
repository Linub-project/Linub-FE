import { MESSAGE_TYPE, parseEnvelope } from "./terminalProtocol.js";

export const createDispatcher = ({ onReady, onPong, onError, onClosed, onUnknown }) => {
    const handlers = new Map([
        [MESSAGE_TYPE.READY, onReady], [MESSAGE_TYPE.PONG, onPong],
        [MESSAGE_TYPE.ERROR, onError], [MESSAGE_TYPE.CLOSED, onClosed]
    ]);
    return text => {
        const message = parseEnvelope(text);
        const handler = handlers.get(message.type);
        if (handler) handler(message);
        else onUnknown?.(message.type);
    };
};
