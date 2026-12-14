
import api from "../api/api";

export const getAllWasteTypes = () =>
  api.get("/waste-types/all");

export const getWasteTypeById = (id) =>
  api.get(`/waste-types/${id}`);

export const createWasteType = (data) =>
  api.post("/waste-types/save", data);

export const updateWasteType = (id, data) =>
  api.put(`/waste-types/${id}`, data);

export const deleteWasteType = (id) =>
  api.delete(`/waste-types/delete/${id}`);

export const getUnusedWasteTypes = () =>
  api.get("/waste-types/unused");
