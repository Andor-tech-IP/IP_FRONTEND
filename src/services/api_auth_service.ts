import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true, // send cookies
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Access token expired
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        // Try refresh
        await axios.post(
          "/api/auth/refresh",
          {},
          { withCredentials: true }
        );

        // Retry original request
        return api(originalRequest);
      } catch {
        // Refresh token expired → full logout
        window.location.href = "/login";
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
