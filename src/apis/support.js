import { publicApi } from "./instance";

export const createInquiry = (form) => {
    return publicApi.post("/api/v1/supports", form);
}

export const getInquiry = (uuid, form) => {
    return publicApi.post(`/api/v1/supports/${uuid}`, form);
}

export const getSupportImage = (uuid, form, { signal } = {}) => {
    return publicApi.post(`/api/v1/supports/${encodeURIComponent(uuid)}/image`, form, {
        responseType: "blob",
        signal
    });
};
