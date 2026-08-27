import axios from "axios";

const API_BASE = "http://localhost:5000/api/jeeps";

export const getJeeps = () => axios.get(API_BASE);
export const getJeep = (id) => axios.get(`${API_BASE}/${id}`);
export const createJeep = (data) => axios.post(API_BASE, data);
export const updateJeep = (id, data) => axios.put(`${API_BASE}/${id}`, data);
export const deleteJeep = (id) => axios.delete(`${API_BASE}/${id}`);
