import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export async function fetchApplications(params = {}) {
  const response = await api.get("/applications", { params });
  return response.data.data;
}

export async function createApplication(payload) {
  const response = await api.post("/applications", payload);
  return response.data.data;
}

export async function updateApplication(id, payload) {
  const response = await api.put(`/applications/${id}`, payload);
  return response.data.data;
}

export async function removeApplication(id) {
  const response = await api.delete(`/applications/${id}`);
  return response.data;
}
