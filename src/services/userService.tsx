import axios from "axios";

const API_URL = "http://localhost:5000/api/users"; 

export const getUsers = () => axios.get(API_URL);

export const addUser = (user: { name: string; email: string }) => axios.post(API_URL, user);

export const updateUser = (id: string, user: { name: string; email: string }) => axios.put(`${API_URL}/${id}`, user);

export const deleteUser = (id: string) => axios.delete(`${API_URL}/${id}`);
