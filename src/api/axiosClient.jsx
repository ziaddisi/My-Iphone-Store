import axios from "axios";
import useAuthStore from "../store/authStore";

const baseURL =
  import.meta.env.VITE_API_BASE_URL || "https://knowledgeshop.runasp.net/api";

const axiosClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

const refreshClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

axiosClient.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();
  const persistedUi = JSON.parse(localStorage.getItem("ziad-phone-ui") || "null");

  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  config.headers["Accept-Language"] = persistedUi?.state?.language || "en";

  return config;
});

let refreshPromise = null;

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const { refreshToken, setSession, clearSession, user } = useAuthStore.getState();

    const shouldRefresh =
      error.response?.status === 401 &&
      refreshToken &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.skipAuthRefresh;

    if (!shouldRefresh) return Promise.reject(error);

    originalRequest._retry = true;

    try {
      refreshPromise ||= refreshClient
        .post("/auth/Account/RefreshToken", { refreshToken })
        .then((response) => response.data)
        .finally(() => {
          refreshPromise = null;
        });

      const data = await refreshPromise;
      const nextAccessToken = data?.accessToken || data?.token;
      const nextRefreshToken = data?.refreshToken || refreshToken;

      if (!nextAccessToken) throw new Error("Refresh response has no access token");

      setSession({
        accessToken: nextAccessToken,
        refreshToken: nextRefreshToken,
        user: data?.user || user,
      });

      originalRequest.headers.Authorization = `Bearer ${nextAccessToken}`;
      return axiosClient(originalRequest);
    } catch (refreshError) {
      clearSession();
      window.dispatchEvent(new CustomEvent("auth:expired"));
      return Promise.reject(refreshError);
    }
  }
);

export default axiosClient;
