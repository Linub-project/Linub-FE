import { api } from "@/apis/instance";

export const getAllDictionary = () => {
    return api.get("/api/v1/admin/dictionaries/all");
}

export const createDictionary = (form) => {
    return api.post("/api/v1/admin/dictionaries", form);
}

export const getAllCategories = () => {
    return api.get("/api/v1/admin/categories/all");
}

export const getAllRelatedInfo = (id) => {
    return api.get(`/api/v1/admin/dictionaries/${id}/relatedInfo`);
}

export const putRelatedInfo = (id, form) => {
    return api.put(`/api/v1/admin/dictionaries/${id}/relations`, form);
}

export const refreshStatistics = () => {
    return api.post("/api/v1/admin/statistics/refresh");
}

export const getDashboardStatistics = () => {
    return api.get("/api/v1/admin/statistics/all");
}

export const getLabStatistics = () => {
    return api.get("/api/v1/admin/labs/sessions");
}

export const createDictionaryComparison = (form) => {
    return api.post("/api/v1/admin/dictionaries/comparison", form);
}

export const getAllDictionaryComparison = () => {
    return api.get("/api/v1/admin/dictionaries/comparison/all");
}

export const createProblem = (form) => {
    return api.post("/api/v1/admin/problems", form);
}

export const createProblemWithFile = (form) => {
    return api.post("/api/v1/admin/problems/file", form);
}

export const getAllProblems = (pageable) => {
    return api.get("/api/v1/admin/problems/all", {
        params: {
            page: pageable.page,
            size: pageable.size,
            sort: `${pageable.sort},${pageable.direction}`
        }
    });
}

export const getProblemDetail = (id) => {
    return api.get(`/api/v1/admin/problems/${id}`);
}

export const updateProblem = (id, form) => {
    return api.put(`/api/v1/admin/problems/${id}`, form);
}

export const getAllProblemRequests = (pageable) => {
    return api.get("/api/v1/admin/problem-requests/all", {
        params: {
            page: pageable.page,
            size: pageable.size,
            sort: `${pageable.sort},${pageable.direction}`
        }
    });
}

export const getAllUsers = (condition, pageable) => {
    return api.get("/api/v1/admin/users/all", {
        params: {
            ...condition,
            page: pageable.page,
            size: pageable.size,
            sort: `${pageable.sort},${pageable.direction}`
        }
    });
}

export const broadcastMessage = (form) => {
    return api.post("/api/v1/admin/notifications/broadcast", form);
}

export const getAllInquiry = (pageable) => {
    return api.get("/api/v1/admin/supports/all", {
        params: {
            page: pageable.page,
            size: pageable.size,
            sort: `${pageable.sort},${pageable.direction}`
        }
    });
}

export const processInquiry = (uuid, form) => {
    return api.patch(`/api/v1/admin/supports/${uuid}/process`, form);
}

export const getAdminSupportImage = (uuid, { signal } = {}) => {
    return api.get(`/api/v1/admin/supports/${encodeURIComponent(uuid)}/image`, {
        responseType: "blob",
        signal
    });
};
