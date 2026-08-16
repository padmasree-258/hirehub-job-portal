import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://127.0.0.1:5000",
});

// 🔐 Attach token to every request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // ✅ SINGLE TOKEN ONLY

    console.log("TOKEN SENT:", token); // debug (remove later if you want)

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// (Optional) Global response error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("API ERROR:", error.response || error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;