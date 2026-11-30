import { api } from "@/apis/instance";

export const getLabCapacity = () => {
    return api.get("/api/v1/labs/capacity");
};
