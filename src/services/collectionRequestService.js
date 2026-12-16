
import api from "../api/api";

export const getAllCollectionRequests = () =>
  api.get("/collection-requests/all");

export const getCollectionRequestById = (id) =>
  api.get(`/collection-requests/${id}`);

export const getCollectionRequestsByStatus = (status) =>
  api.get("/collection-requests/by-status", {
    params: { status },
  });

export const createCollectionRequest = (data) =>
  api.post("/collection-requests/save", data);

export const updateCollectionRequestStatus = (id, status) =>
  api.patch(`/collection-requests/${id}/status`, null, {
    params: { status },
  });

export const deleteCollectionRequest = (id) =>
  api.delete(`/collection-requests/delete/${id}`);

export const getCollectionRequestStats = () =>
  api.get("/collection-requests/stats/by-status");

export const getCollectionRequestsBetweenDates = (start, end) =>
  api.get("/collection-requests/between", {
    params: { start, end },
  });