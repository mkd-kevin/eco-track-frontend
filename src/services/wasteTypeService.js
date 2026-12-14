
import api from "../api/api";

export const getAllWasteTypes = () =>
  api.get("/waste-types/all");

export const createWasteType = (data) =>
  api.post("/waste-types/save", data);

export const updateWasteType = (id, data) =>
  api.put(`/waste-types/update/${id}`, data);

export const deleteWasteType = (id) =>
  api.delete(`/waste-types/delete/${id}`);
