import { useEffect, useState } from "react";
import * as L from "../apis/lab.js";
import { readConfig, safeApiMessage } from "../lab/sessionAdapter.js";

export default function useLabConfig() {
    const [config, setConfig] = useState(null);
    const [error, setError] = useState("");
    const [revision, setRevision] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        setError("");
        L.getLabConfig({ signal: controller.signal })
            .then(readConfig)
            .then(data => { if (!controller.signal.aborted) setConfig(data); })
            .catch(error => {
                if (!controller.signal.aborted) setError(safeApiMessage(error, "실습 설정 조회 실패"));
            });
        return () => controller.abort();
    }, [revision]);
    return { config, error, reload: () => setRevision(n => n + 1) };
}
