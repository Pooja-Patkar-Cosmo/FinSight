
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

// Automatically attach JWT to protected API requests
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("finsight_token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const getApiErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {
    return (
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        fallback
    );
};

export default API;
