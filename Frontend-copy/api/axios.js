import axios from "axios" 
import { useAuthStore } from "../store/authStore";

export const BASE_URL =
  "https://compatriotic-hawknosed-keeley.ngrok-free.dev/api";
export const api = axios.create({
    baseURL: BASE_URL,
}
)
api.interceptors.request.use(async (config) => {
  const auth = useAuthStore.getState();
  const token = auth.token;
  console.log(token)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});