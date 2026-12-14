
import api from "../api/api";

export const createWasteRecord = (collectionRequestId, data) =>
  api.post("/waste-records/save", data, {
    params: { collectionRequestId },
  });

export const getWasteRecordsByResident = (houseNumber) =>
  api.get(`/waste-records/resident/${houseNumber}`);

export const deleteWasteRecord = (id) =>
  api.delete(`/waste-records/delete/${id}`);
