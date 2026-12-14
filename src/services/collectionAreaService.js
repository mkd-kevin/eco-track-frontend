
import api from "../api/api";

export const getAllCollectionAreas = () =>
  api.get("/collection-areas/all");

export const getFreeCollectionAreas = () =>
  api.get("/collection-areas/free");

export const createCollectionArea = (data) =>
  api.post("/collection-areas/save", data);

export const updateCollectionArea = (id, data) =>
  api.put(`/collection-areas/update/${id}`, data);

export const deleteCollectionArea = (id) =>
  api.delete(`/collection-areas/delete/${id}`);
