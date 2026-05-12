import axios from "axios";

const api = "https://dummyjson.com";
const axiosInstance = axios.create({
  baseURL: api,

  headers: {
    "Content-Type": "application/json;charset=utf-8",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      alert("401 Unauthorized xətası");
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
