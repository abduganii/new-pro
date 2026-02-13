


import axios from "axios";
import qs from "qs";

import { useAuthStore } from "@/store/auth-store";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || "https://api-bizzon.calypso.uz/api" ,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    // "Accept-Encoding":'gzip,deflate,compress',
    // "Content-Encoding": "br"
  },
  paramsSerializer: (params) => {
    return qs.stringify(params, { arrayFormat: "repeat" });
  }
});

api.interceptors.request.use(
  (config) => {
    const isPublicApi = useAuthStore.getState().token;
    if (isPublicApi) {
      config.headers["Authorization"] = `Bearer ${isPublicApi}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
