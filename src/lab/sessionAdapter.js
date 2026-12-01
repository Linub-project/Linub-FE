import { SESSION_STATUS } from "./status.js";

export const readSession = (response) => {
    const data = response.data;
    if (!Object.values(SESSION_STATUS).includes(data?.status)) {
        throw new Error("LabSessionResponse.status 규격을 확인해 주세요.");
    }
    return data;
};

// The current DTO has no environment, spec, start time or expiry fields.
// Do not infer running resources or expiry from config defaults or entity timestamps.
export const readSessionDetails = session => ({
    id: session?.id ?? null,
    status: session?.status ?? null,
    useCnt: session?.useCnt ?? null,
    createdAt: session?.createdAt ?? null,
    updatedAt: session?.updatedAt ?? null,
    environment: null,
    spec: null,
    expiresAtMs: null
});

export const readConfig = ({ data }) => {
    if (!Array.isArray(data?.environments) || !Array.isArray(data?.specs)) {
        throw new Error("Lab config 응답 규격을 확인해 주세요.");
    }
    const sorted = list => [...list].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
    return { ...data, environments: sorted(data.environments), specs: sorted(data.specs) };
};

export const readCapacity = ({ data }) => {
    if (![data?.maxCount, data?.usedCount, data?.availableCount].every(n => Number.isInteger(n) && n >= 0)) {
        throw new Error("Lab capacity 응답 규격을 확인해 주세요.");
    }
    return data;
};

export const readTicket = ({ data }) => {
    if (typeof data?.ticket !== "string" || !data.ticket) throw new Error("연결 티켓 발급 실패");
    return data.ticket;
};

// Never log raw Axios errors: request headers may include access tokens.
export const safeApiMessage = (error, fallback) => {
    const status = error?.response?.status;
    return status ? `${fallback} (HTTP ${status})` : fallback;
};
