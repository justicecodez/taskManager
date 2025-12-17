import axios from "axios";
import { BACKEND_HOST } from "../Routes/Route";

const AxiosClient = axios.create({
  baseURL: BACKEND_HOST,
  withCredentials: true,
});

AxiosClient.interceptors.request.use((config) => {
  const token = document.cookie
    .split("; ")
    .find((row) => row.startsWith("XSRF-TOKEN="))
    ?.split("=")[1];

  if (token) {
    config.headers["X-XSRF-TOKEN"] = decodeURIComponent(token);
  }
  return config;
});

AxiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject({
        status: "NETWORK_ERROR",
        message: "Network Error – could not reach server",
        errors: null,
      });
    }

    return Promise.reject({
      status: error.response.status,
      message: error.response.data?.message || "Unexpected error",
      errors: error.response.data?.errors || null,
    });;
  }
);

export default AxiosClient;
