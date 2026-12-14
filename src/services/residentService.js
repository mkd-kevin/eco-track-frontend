
import api from "../api/api";

export const getAllResidents = () =>
  api.get("/residents/all");

export const createResident = (data) =>
  api.post("/residents/save", data);

export const updateResident = (id, data) =>
  api.put(`/residents/update/${id}`, data);

export const deleteResident = (id) =>
  api.delete(`/residents/delete/${id}`);

export const searchResidentsByLastName = (lastName) =>
  api.get("/residents/by-last-name", {
    params: { lastName },
  });
