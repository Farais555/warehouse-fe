import axios from "axios";

const url = "http://127.0.0.1:8000";

export const API = axios.create({
   baseURL: `${url}/api`,
});

export const productImageStorage = `${url}/storage/products`;

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
