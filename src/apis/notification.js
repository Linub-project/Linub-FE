import { api } from "./instance";

export const getAllMyNotification = () => {
    return api.get("/api/v1/notifications/all");
}

export const readNotification = (id) => {
    return api.patch(`/api/v1/notifications/read/${id}`);
}

export const readAllNotifications = () => {
    return api.patch("/api/v1/notifications/read/all");
}
