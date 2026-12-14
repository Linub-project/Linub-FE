import { useCallback, useEffect, useRef, useState } from "react";
import * as L from "../apis/lab.js";
import { LAB_CLIENT } from "../lab/config.js";
import { SESSION_STATUS as S } from "../lab/status.js";
import { readSession, safeApiMessage } from "../lab/sessionAdapter.js";

export default function useLabSession() {
    const [session, setSession] = useState(null);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const alive = useRef(false);
    const query = useRef(null);
    const mutation = useRef(null);

    const refresh = useCallback(async () => {
        if (!alive.current || mutation.current || query.current) return null;
        const controller = new AbortController();
        query.current = controller;
        try {
            const data = readSession(await L.getLabSession({ signal: controller.signal }));
            if (alive.current && !controller.signal.aborted) { setSession(data); setError(""); }
            return data;
        } catch (error) {
            if (error.response?.data?.code === "LAB_USAGE_002") {
                setSession({
                    status: S.IDLE
                });

                setError(null);
                return;
            }
            if (alive.current && !controller.signal.aborted) setError(safeApiMessage(error, "내 실습 상태 조회 실패"));
            return null;
        } finally {
            if (query.current === controller) query.current = null;
        }
    }, []);
    useEffect(() => {
        alive.current = true;
        void refresh();
        return () => {
            alive.current = false;
            query.current?.abort(); query.current = null;
            mutation.current?.abort(); mutation.current = null;
        };
    }, [refresh]);
    const transitional = session?.status === S.STARTING || session?.status === S.STOPPING;
    useEffect(() => {
        const timer = setInterval(refresh, transitional ? LAB_CLIENT.TRANSITION_POLL_MS : LAB_CLIENT.SESSION_POLL_MS);
        return () => clearInterval(timer);
    }, [refresh, transitional]);

    const mutate = useCallback(async (action, body) => {
        if (!alive.current || mutation.current) return null;
        query.current?.abort(); query.current = null;
        const controller = new AbortController();
        mutation.current = controller;
        setBusy(true); setError("");
        let result = null, failure = "";
        try {
            if (action === "start") {
                result = readSession(await L.startLabSession(body, { signal: controller.signal }));
            } else {
                await L.stopLabSession({ signal: controller.signal });
                // DELETE returns text, so obtain authoritative state with GET.
                result = readSession(await L.getLabSession({ signal: controller.signal }));
            }
            if (alive.current && !controller.signal.aborted) setSession(result);
        } catch (error) {
            failure = safeApiMessage(error, action === "start" ? "실습 시작 실패 또는 결과 확인 실패" : "실습 종료 실패 또는 결과 확인 실패");
        } finally {
            if (mutation.current === controller) {
                mutation.current = null;
                if (alive.current && !controller.signal.aborted) {
                    if (failure) {
                        setSession(null);
                        setError(failure);
                    }
                    setBusy(false);
                }
            }
        }
        return controller.signal.aborted ? null : result;
    }, []);
    const start = useCallback((environment, spec) => mutate("start", { environment, spec }), [mutate]);
    const stop = useCallback(() => mutate("stop"), [mutate]);
    return { session, error, busy, refresh, start, stop };
}
