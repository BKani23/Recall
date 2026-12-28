import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.PROD
    ? "https://https://recall-bk.vercel.app/api/notes"
    : "http://localhost:3000/api/notes",
});
export const createNote = (data) => API.post("/", data);

export const getNotes = () => API.get("/");

export const getTrashNotes = () => API.get("/trash");


export const getNoteById = (id) => API.get(`/${id}`);

export const updateNote = (id, data) => API.put(`/${id}`, data);

export const deleteNote = (id) => API.delete(`/${id}`);

export const softDeleteNote = (id) => API.put(`/${id}`, { isDeleted: true });

export const duplicateNote = (id) => API.post(`/${id}/duplicate`);