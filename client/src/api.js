import axios from "axios";

// Change this URL when you deploy the backend
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default api;
