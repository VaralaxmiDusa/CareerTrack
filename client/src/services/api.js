import axios from "axios";
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||"http://localhost:5000/api"});
api.interceptors.request.use((config)=>{const token=localStorage.getItem("careertrack_token");if(token)config.headers.Authorization=`Bearer ${token}`;return config;});
export async function loginUser(payload){return (await api.post("/auth/login",payload)).data;}
export async function registerUser(payload){return (await api.post("/auth/register",payload)).data;}
export async function fetchApplications(params={}){return (await api.get("/applications",{params})).data.data;}
export async function createApplication(payload){return (await api.post("/applications",payload)).data.data;}
export async function updateApplication(id,payload){return (await api.put(`/applications/${id}`,payload)).data.data;}
export async function removeApplication(id){return (await api.delete(`/applications/${id}`)).data;}
export default api;
