
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import {
  getCollectorById,
  getResidentsOfCollector,
  addWasteTypeToCollector,
  changeCollectorCollectionArea,
} from "../services/collectorService";

import { getAllWasteTypes } from "../services/wasteTypeService";
import { getAllCollectionAreas } from "../services/collectionAreaService";
import { readError } from "../api/api";

function CollectorDetailsPage() {
  const { id } = useParams();

  const [collector, setCollector] = useState(null);
  const [residents, setResidents] = useState([]);
  const [wasteTypes, setWasteTypes] = useState([]);
  const [collectionAreas, setCollectionAreas] = useState([]);

  const [selectedWasteTypeId, setSelectedWasteTypeId] = useState("");
  const [selectedAreaNumber, setSelectedAreaNumber] = useState("");

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    loadDetails();
  }, [id]);

  async function loadDetails(clearMessage = true) {
    setLoading(true);

    if (clearMessage) {
      setMessage("");
    }

    try {
      const [
        collectorResponse,
        residentsResponse,
        wasteResponse,
        areasResponse,
      ] = await Promise.all([
        getCollectorById(id),
        getResidentsOfCollector(id),
        getAllWasteTypes(),
        getAllCollectionAreas(),
      ]);

      setCollector(collectorResponse.data);
      setResidents(residentsResponse.data);
      setWasteTypes(wasteResponse.data);
      setCollectionAreas(areasResponse.data);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleAddWasteType(event) {
    event.preventDefault();

    if (!selectedWasteTypeId) {
      setMessage("Please select a waste type.");
      setMessageType("error");
      return;
    }

    try {
      const response = await addWasteTypeToCollector(
        id,
        selectedWasteTypeId
      );

      setMessage(response.data);
      setMessageType("success");
      setSelectedWasteTypeId("");

      await loadDetails(false);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  async function handleChangeArea(event) {
    event.preventDefault();

    if (!selectedAreaNumber) {
      setMessage("Please select a collection area.");
      setMessageType("error");
      return;
    }

    try {
      const response = await changeCollectorCollectionArea(
        id,
        selectedAreaNumber
      );

      setMessage(response.data);
      setMessageType("success");
      setSelectedAreaNumber("");

      await loadDetails(false);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  if (loading) {
    return <p>Loading collector details...</p>;
  }

  if (!collector) {
    return (
      <div>
        <p style={{ color: "red" }}>
          {message || "Collector not found."}
        </p>
        <Link to="/collectors">Back to Collectors</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Collector Details</h2>

      {message && (
        <p style={{ color: messageType === "success" ? "green" : "red" }}>
          {message}
        </p>
      )}

      <h3>Collector Information</h3>

      <p><strong>First name:</strong> {collector.firstName}</p>
      <p><strong>Last name:</strong> {collector.lastName}</p>
      <p><strong>Phone:</strong> {collector.phone}</p>

      <p>
        <strong>Collection area:</strong>{" "}
        {collector.collectionArea
          ? `${collector.collectionArea.areaNumber} - ${collector.collectionArea.name}`
          : "No collection area"}
      </p>

      <h3>Assigned Waste Types</h3>

      {collector.wasteTypes?.length > 0 ? (
        <ul>
          {collector.wasteTypes.map((wasteType) => (
            <li key={wasteType.id}>{wasteType.name}</li>
          ))}
        </ul>
      ) : (
        <p>No waste types assigned.</p>
      )}

      <h3>Add Waste Type</h3>

      <form onSubmit={handleAddWasteType}>
        <select
          value={selectedWasteTypeId}
          onChange={(event) => setSelectedWasteTypeId(event.target.value)}
        >
          <option value="">Select a waste type</option>

          {wasteTypes
            .filter(
              (wasteType) =>
                !collector.wasteTypes?.some(
                  (assigned) => assigned.id === wasteType.id
                )
            )
            .map((wasteType) => (
              <option key={wasteType.id} value={wasteType.id}>
                {wasteType.name}
              </option>
            ))}
        </select>

        <button type="submit">Add Waste Type</button>
      </form>

      <h3>Change Collection Area</h3>

      <form onSubmit={handleChangeArea}>
        <select
          value={selectedAreaNumber}
          onChange={(event) => setSelectedAreaNumber(event.target.value)}
        >
          <option value="">Select a collection area</option>

          {collectionAreas
            .filter(
              (area) => area.areaNumber !== collector.collectionArea?.areaNumber
            )
            .map((area) => (
              <option key={area.id} value={area.areaNumber}>
                {area.areaNumber} - {area.name}
              </option>
            ))}
        </select>

        <button type="submit">Change Collection Area</button>
      </form>

      <h3>Residents Assigned to This Collector</h3>

      {residents.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>House Number</th>
              <th>Phone</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {residents.map((resident) => (
              <tr key={resident.id}>
                <td>{resident.firstName}</td>
                <td>{resident.lastName}</td>
                <td>{resident.houseNumber}</td>
                <td>{resident.phone}</td>
                <td>{resident.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No residents assigned to this collector.</p>
      )}

      <p>
        <Link to="/collectors">Back to Collectors</Link>
      </p>
    </div>
  );
}

export default CollectorDetailsPage;
