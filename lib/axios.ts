import { ROOT_PATH } from "@/constants/UrlPaths";
import { getAuthToken } from "@/utils/AuthToken";
import axios from "axios";

// 👉 Base URL of your API
const API_BASE_URL = ROOT_PATH;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// --- Request Interceptor (e.g. attach auth token)
api.interceptors.request.use(
  async (config) => {
    const token = await getAuthToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
