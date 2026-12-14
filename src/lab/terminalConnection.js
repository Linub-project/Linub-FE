import { LAB_CLIENT as C, LAB_WS_URL } from "./config.js";
import { CONNECTION_STATUS as S, SESSION_STATUS } from "./status.js";
import { readSession, readTicket, safeApiMessage } from "./sessionAdapter.js";
import { byteLength, encodeInputFrames, encodeResize, envelope, MESSAGE_TYPE } from "./terminalProtocol.js";
import { createDispatcher } from "./terminalHandlers.js";

const NON_RETRY_CLOSE = new Set([1000, 1003, 1007, 1008, 1009]);
const CLOSE_LABEL = {
    1000: "정상 종료", 1003: "지원하지 않는 데이터", 1006: "비정상 연결 종료",
    1007: "잘못된 메시지", 1008: "접속 거부 또는 정책 위반",
    1009: "메시지 크기 초과", 1011: "서버 내부 오류"
};

export const createLabConnection = ({ onStatus, onOutput, onReady, onNotice, onSession,
    reconnectTimeoutSeconds, api, createSocket = url => new WebSocket(url) }) => {
    let socket = null, abort = null, generation = 0, stopped = true, ready = false;
    let retryTimer, readyTimer, pingTimer, pongTimer, inputTimer;
    let retryCount = 0, retrySince = null, pendingPing = null, pingSequence = 0;
    let inputQueue = [], inputBytes = 0;

    const status = value => onStatus?.(value);
    const notice = message => onNotice?.(message);
    const isOpen = () => socket?.readyState === 1;
    const retryDeadline = () => retrySince !== null && Number.isFinite(reconnectTimeoutSeconds) && reconnectTimeoutSeconds >= 0
        ? retrySince + reconnectTimeoutSeconds * 1000 : Infinity;
    const remainingTime = () => Math.max(0, retryDeadline() - Date.now());
    const active = (id, ws) => !stopped && id === generation && (!ws || socket === ws);

    const clearTimers = () => {
        clearTimeout(retryTimer); clearTimeout(readyTimer); clearTimeout(pongTimer);
        clearInterval(pingTimer); clearTimeout(inputTimer);
        retryTimer = readyTimer = pongTimer = pingTimer = inputTimer = undefined;
        pendingPing = null;
    };
    const detach = (reportDropped = false) => {
        ready = false;
        clearTimers();
        abort?.abort(); abort = null;
        if (inputQueue.length && reportDropped) notice("연결이 종료되어 일부 대기 입력이 전송되지 않았습니다.");
        inputQueue = []; inputBytes = 0;
        const old = socket; socket = null;
        if (old) {
            old.onopen = old.onmessage = old.onerror = old.onclose = null;
            if (old.readyState < 2) old.close(1000, "Client disconnect");
        }
    };
    const finish = (next = S.DISCONNECTED) => {
        stopped = true; generation++; detach(); status(next);
    };
    const send = frame => {
        if (!ready || !isOpen()) return false;
        try { socket.send(frame); return true; }
        catch { failTransport("메시지 전송 실패"); return false; }
    };
    const scheduleRetry = (message) => {
        generation++; detach(true);
        if (stopped) return;
        retrySince ??= Date.now();
        const delay = C.RETRY_DELAYS_MS[retryCount];
        const deadline = retryDeadline();
        if (delay === undefined || Date.now() + delay >= deadline) {
            notice(`${message} · 자동 재접속 종료. 수동으로 다시 연결해 주세요.`);
            finish(S.ERROR); return;
        }
        retryCount++;
        status(S.RECONNECTING);
        notice(`${message} · ${delay / 1000}초 후 재접속 (${retryCount}/${C.RETRY_DELAYS_MS.length})`);
        retryTimer = setTimeout(() => {
            if (stopped) return;
            if (Date.now() >= deadline) { notice("재접속 유예 시간이 지났습니다."); finish(S.ERROR); return; }
            void connectAttempt(true);
        }, delay);
    };
    function failTransport(message) {
        if (!stopped) scheduleRetry(message);
    }
    const heartbeat = () => {
        if (!ready || !isOpen() || pendingPing) return;
        const requestId = `ping-${Date.now()}-${++pingSequence}`;
        if (!send(envelope(MESSAGE_TYPE.PING, undefined, requestId))) return;
        pendingPing = requestId;
        pongTimer = setTimeout(() => failTransport("PONG 응답 시간 초과"), C.PONG_TIMEOUT_MS);
    };
    const drainInput = () => {
        inputTimer = undefined;
        if (!ready || !isOpen()) return;
        if (inputQueue.length && socket.bufferedAmount < C.SOCKET_BUFFER_BYTES) {
            const frame = inputQueue[0];
            if (!send(frame)) return;
            inputQueue.shift(); inputBytes -= byteLength(frame);
        }
        // Pace consecutive events too, not only a single paste.
        if (inputQueue.length) inputTimer = setTimeout(drainInput, C.INPUT_INTERVAL_MS);
    };
    const sendInput = (data) => {
        if (!ready || !isOpen() || typeof data !== "string" || !data) return false;
        // A huge paste is rejected before allocating many frames.
        if (data.length > C.INPUT_QUEUE_BYTES || byteLength(data) > C.INPUT_QUEUE_BYTES) {
            notice("붙여넣기 크기가 너무 큽니다. 나누어 입력해 주세요."); return false;
        }
        const frames = encodeInputFrames(data);
        const size = frames.reduce((sum, frame) => sum + byteLength(frame), 0);
        if (inputBytes + size > C.INPUT_QUEUE_BYTES) {
            notice("입력 대기열이 가득 찼습니다. 잠시 후 다시 입력해 주세요."); return false;
        }
        inputQueue.push(...frames); inputBytes += size;
        if (inputTimer === undefined) {
            // First batch is sent after a short delay; all input remains ordered.
            inputTimer = setTimeout(drainInput, C.INPUT_INTERVAL_MS);
        }
        return true;
    };
    const sendResize = (cols, rows) => {
        const frame = encodeResize(cols, rows);
        return frame ? send(frame) : false;
    };

    async function connectAttempt(retrying) {
        const id = ++generation;
        abort = new AbortController();
        const { signal } = abort;
        status(retrying ? S.RECONNECTING : S.CONNECTING);
        let stage = "session";
        const timeout = () => Math.max(1, Math.min(C.READY_TIMEOUT_MS, remainingTime()));
        const checkBudget = () => {
            if (remainingTime() > 0) return true;
            notice("재접속 유예 시간이 지났습니다."); finish(S.ERROR); return false;
        };
        try {
            if (!checkBudget()) return;
            const session = readSession(await api.getLabSession({ signal, timeout: timeout() }));
            if (!active(id) || !checkBudget()) return;
            onSession?.(session);
            if (session.status !== SESSION_STATUS.RUNNING) {
                notice(`실습이 실행 중이 아닙니다 (${session.status}).`);
                finish(S.DISCONNECTED); return;
            }
            stage = "ticket";
            const ticket = readTicket(await api.issueLabTicket({ signal, timeout: timeout() }));
            if (!active(id) || !checkBudget()) return;
            stage = "socket";
            const url = new URL(LAB_WS_URL);
            url.searchParams.set("ticket", ticket);
            const ws = createSocket(url.toString());
            socket = ws;
            ws.binaryType = "arraybuffer";
            const dispatch = createDispatcher({
                onReady: () => {
                    if (ready || !checkBudget()) return;
                    clearTimeout(readyTimer); ready = true;
                    retryCount = 0; retrySince = null;
                    notice(""); status(S.CONNECTED);
                    pingTimer = setInterval(heartbeat, C.PING_MS);
                    onReady?.();
                },
                onPong: message => {
                    if (pendingPing && message.requestId === pendingPing) {
                        pendingPing = null; clearTimeout(pongTimer);
                    }
                },
                onError: message => notice(
                    typeof message.payload?.message === "string" ? message.payload.message : "서버에서 오류를 알렸습니다."
                ),
                // Payload is not specified. Treat as a terminal notice, not a reason to delete the container.
                onClosed: () => { notice("서버가 터미널 연결 종료를 알렸습니다."); finish(S.DISCONNECTED); }
            });
            ws.onopen = () => { /* READY, not onopen, activates input. */ };
            ws.onmessage = event => {
                if (!active(id, ws)) return;
                if (event.data instanceof ArrayBuffer) onOutput?.(new Uint8Array(event.data));
                else if (typeof event.data === "string") {
                    try { dispatch(event.data); }
                    catch { notice("서버 제어 메시지를 처리하지 못했습니다."); finish(S.ERROR); }
                }
            };
            ws.onerror = () => {
                // Browser provides no reliable handshake error detail. onclose/timeout handles retries.
                if (active(id, ws)) notice("WebSocket 통신 오류가 발생했습니다.");
            };
            ws.onclose = event => {
                if (!active(id, ws)) return;
                const message = event.reason || CLOSE_LABEL[event.code] || `연결 종료 (${event.code})`;
                if (NON_RETRY_CLOSE.has(event.code)) {
                    notice(message); finish(event.code === 1000 ? S.DISCONNECTED : S.ERROR);
                } else scheduleRetry(message);
            };
            readyTimer = setTimeout(() => {
                if (active(id, ws) && !ready) failTransport("READY 응답 시간 초과");
            }, timeout());
        } catch (error) {
            if (!active(id) || signal.aborted) return;
            const httpStatus = error?.response?.status;
            const message = safeApiMessage(error, stage === "session" ? "실습 상태 조회 실패" : stage === "ticket" ? "티켓 발급 실패" : "연결 생성 실패");
            if (httpStatus && httpStatus >= 400 && httpStatus < 500 && httpStatus !== 408 && httpStatus !== 429) {
                notice(message); finish(S.ERROR);
            } else scheduleRetry(message);
        }
    }
    const connect = () => {
        if (!stopped) return;
        stopped = false; retryCount = 0; retrySince = null;
        notice(""); void connectAttempt(false);
    };
    const disconnect = () => { if (!stopped) finish(); };
    return { connect, disconnect, sendInput, sendResize, isReady: () => ready };
};
