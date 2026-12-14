import { api } from "@/apis/instance";

const BASE_PATH = "/api/v1/labs";

export const getLabCapacity = (config) => {
    return api.get(`${BASE_PATH}/capacity`, config);
};

export const getLabConfig = (config) => {
    return api.get(`${BASE_PATH}/config`, config);
};

export const getLabSession = (config) => {
    return api.get(`${BASE_PATH}/sessions/me`, config);
};

export const startLabSession = (data, config) => {
    return api.post(`${BASE_PATH}/sessions/me`, data, config);
};

export const stopLabSession = (config) => {
    return api.delete(`${BASE_PATH}/sessions/me`, config);
};

export const issueLabTicket = (config) => {
    return api.post(
        `${BASE_PATH}/sessions/me/ticket`,
        undefined,
        config
    );
};