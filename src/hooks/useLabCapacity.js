import { useCallback, useEffect, useRef, useState } from "react";
import * as L from "../apis/lab.js";
import { LAB_CLIENT } from "../lab/config.js";
import { readCapacity, safeApiMessage } from "../lab/sessionAdapter.js";

export default function useLabCapacity() {
    const [capacity, setCapacity] = useState(null);
    const [error, setError] = useState("");
    const request = useRef(null);
    const alive = useRef(false);
    const refresh = useCallback(async () => {
        if (!alive.current) return null;
        request.current?.abort();
        const controller = new AbortController();
        request.current = controller;
        try {
            const data = readCapacity(await L.getLabCapacity({ signal: controller.signal }));
            if (!controller.signal.aborted) { setCapacity(data); setError(""); }
            return data;
        } catch (error) {
            if (!controller.signal.aborted) setError(safeApiMessage(error, "이용 현황 조회 실패"));
            return null;
        } finally {
            if (request.current === controller) request.current = null;
        }
    }, []);
    useEffect(() => {
        alive.current = true;
        void refresh();
        const timer = setInterval(refresh, LAB_CLIENT.CAPACITY_POLL_MS);
        return () => { alive.current = false; clearInterval(timer); request.current?.abort(); };
    }, [refresh]);
    return { capacity, error, refresh };
}
