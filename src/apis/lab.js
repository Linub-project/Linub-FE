import { api } from "@/apis/instance";

export const getLabCapacity = () => {
    return api.get("/api/v1/labs/capacity");
};

export const getLabConfig = () => {
    return api.get("/api/v1/labs/config");
}