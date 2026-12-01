export const LAB_WS_URL = "wss://returns.ddns.net/linub/ws/lab";

export const LAB_LIMIT = Object.freeze({
    INPUT_BYTES: 4096,
    TEXT_BYTES: 16 * 1024,
    MAX_COLS: 300,
    MAX_ROWS: 100
});

// Client-side choices, not server policy.
export const LAB_CLIENT = Object.freeze({
    CAPACITY_POLL_MS: 10000,
    SESSION_POLL_MS: 10000,
    TRANSITION_POLL_MS: 1000,
    PING_MS: 30000,
    PONG_TIMEOUT_MS: 10000,
    READY_TIMEOUT_MS: 15000,
    RESIZE_DEBOUNCE_MS: 120,
    RETRY_DELAYS_MS: [1000, 2000, 4000, 8000],
    INPUT_QUEUE_BYTES: 64 * 1024,
    SOCKET_BUFFER_BYTES: 64 * 1024,
    INPUT_INTERVAL_MS: 25
});

export const LAB_ROUTES = Object.freeze({
    entry: "/lab/entry",
    practice: "/lab/practice"
});
