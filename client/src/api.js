import axios from "axios";

// Change this URL when you deploy the backend
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Send the login token with every request (if the user is logged in)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
