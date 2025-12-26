import axios from "axios";

const backendURL = import.meta.env.VITE_BACKEND_URL;

const axiosInstance = axios.create({
  baseURL: `${backendURL}/api`,
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve();
    }
  });
  failedQueue = [];
};

axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    // ❌ If refresh-token itself fails → logout
    if (originalRequest?.url?.includes("/user/refresh-token")) {
      window.location.replace("/login");
      return Promise.reject(error);
    }

    // ✅ Handle expired access token
    if (error.response?.status === 401 && !originalRequest.__isRetryRequest) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => axiosInstance(originalRequest));
      }

      originalRequest.__isRetryRequest = true;
      isRefreshing = true;

      try {
        await axiosInstance.get("/user/refresh-token");

        processQueue();
        return axiosInstance(originalRequest);
      } catch (err) {
        processQueue(err);
        window.location.replace("/login");
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
