
import api from "../api/api";

export const getAllCollectors = () =>
  api.get("/collectors/all");

export const getCollectorById = (id) =>
  api.get(`/collectors/${id}`);

export const createCollector = (data) =>
  api.post("/collectors/save", data);

export const updateCollector = (id, data) =>
  api.put(`/collectors/update/${id}`, data);

export const deleteCollector = (id) =>
  api.delete(`/collectors/delete/${id}`);

export const getResidentsOfCollector = (collectorId) =>
  api.get(`/residents/of-collector/${collectorId}`);

export const addWasteTypeToCollector = (collectorId, wasteTypeId) =>
  api.put(`/collectors/${collectorId}/waste-types/${wasteTypeId}`);

export const changeCollectorCollectionArea = (collectorId, areaNumber) =>
  api.patch(`/collectors/${collectorId}/collection-area`, null, {
    params: { areaNumber },
  });
