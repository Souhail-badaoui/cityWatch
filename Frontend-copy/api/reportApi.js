import { useAuthStore } from "../store/authStore.js";
import {api, BASE_URL} from "./axios.js";

export const fetchReports = async () => {
    const res = await api.get("/reports");
  return res.data;
}
export const fetchReportById = async (id) => {
  console.log(`Fetching report with ID: ${id}`);
  const res = await api.get(`/reports/${id}`);
  console.log("FULL RESPONSE 👉", res.data);
  return res.data;
  
};
export const updateReportById = async (id , data) => {
  const res = await api.patch(`/reports/${id}` , data);
  return res.data;
}
export const removeReportById = async (id) => {
  const res = await api.delete(`/reports/${id}`);
  return res.data;
}
export const createReport = async (formData) => {
  const token = useAuthStore.getState().token;

  const res = await fetch(`${BASE_URL}/reports`, {
    method: "POST",
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: formData,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Failed to create report");
  }

  return res.json();
};
export const getReportsByEmail = async (email) => {
  const res = await api.get(`/reports/email/${email}`);
  return res.data;
};
export const fetchCategories = async () => {
    const res = await api.get("/categories");
  return res.data;
};
