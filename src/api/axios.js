import axios from "axios";

const api = axios.create({
    baseURL: "https://fakestoreapi.com",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {
        const apiKey = "YOUR_API_KEY";
        // Add API Key
        config.headers["x-api-key"] = apiKey;
        config.headers["ip"] = localStorage.getItem("client_ip") || "";

        // Add Token
        const token = localStorage.getItem("token") || sessionStorage.getItem("token") || null;

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            console.log("Unauthorized");
        }

        return Promise.reject(error);
    }
);

export default api;