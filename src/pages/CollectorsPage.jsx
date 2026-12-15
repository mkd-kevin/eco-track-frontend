
import { useEffect, useState } from "react";
import { Link } from "react-router";

import {
  getAllCollectors,
  createCollector,
  updateCollector,
  deleteCollector,
} from "../services/collectorService";

import { getAllCollectionAreas } from "../services/collectionAreaService";
import { getAllWasteTypes } from "../services/wasteTypeService";
import { readError } from "../api/api";

function CollectorsPage() {
  const [collectors, setCollectors] = useState([]);
  const [collectionAreas, setCollectionAreas] = useState([]);
  const [wasteTypes, setWasteTypes] = useState([]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [collectionAreaId, setCollectionAreaId] = useState("");
  const [selectedWasteTypes, setSelectedWasteTypes] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  async function loadInitialData() {
    setLoading(true);

    try {
      const [collectorResponse, areaResponse, wasteResponse] =
        await Promise.all([
          getAllCollectors(),
          getAllCollectionAreas(),
          getAllWasteTypes(),
        ]);

      setCollectors(collectorResponse.data);
      setCollectionAreas(areaResponse.data);
      setWasteTypes(wasteResponse.data);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function loadCollectors() {
    setLoading(true);

    try {
      const response = await getAllCollectors();
      setCollectors(response.data);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const data = {
      firstName,
      lastName,
      phone,
      collectionArea: collectionAreaId
        ? { id: collectionAreaId }
        : null,
      wasteTypes: selectedWasteTypes.map((id) => ({ id })),
    };

    try {
      let response;

      if (editingId) {
        response = await updateCollector(editingId, data);
      } else {
        response = await createCollector(data);
      }

      setMessage(response.data);
      setMessageType("success");

      clearForm();
      await loadCollectors();
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  function handleEdit(collector) {
    setEditingId(collector.id);
    setFirstName(collector.firstName || "");
    setLastName(collector.lastName || "");
    setPhone(collector.phone || "");
    setCollectionAreaId(collector.collectionArea?.id || "");
    setSelectedWasteTypes(
      collector.wasteTypes?.map((wasteType) => wasteType.id) || []
    );
    setMessage("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this collector?")) {
      return;
    }

    try {
      const response = await deleteCollector(id);

      setMessage(response.data);
      setMessageType("success");

      await loadCollectors();
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  function clearForm() {
    setEditingId(null);
    setFirstName("");
    setLastName("");
    setPhone("");
    setCollectionAreaId("");
    setSelectedWasteTypes([]);
  }

  function cancelEdit() {
    clearForm();
    setMessage("");
  }

  function handleWasteTypeChange(event) {
    const selectedOptions = Array.from(
      event.target.selectedOptions,
      (option) => option.value
    );

    setSelectedWasteTypes(selectedOptions);
  }

  return (
    <div>
      <h2>Collectors</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="firstName">First name:</label>
          <input
            id="firstName"
            type="text"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="lastName">Last name:</label>
          <input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="phone">Phone:</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="collectionArea">Collection area:</label>
          <select
            id="collectionArea"
            value={collectionAreaId}
            onChange={(event) => setCollectionAreaId(event.target.value)}
          >
            <option value="">No collection area</option>

            {collectionAreas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.areaNumber} - {area.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="wasteTypes">Waste types:</label>
          <select
            id="wasteTypes"
            multiple
            value={selectedWasteTypes}
            onChange={handleWasteTypeChange}
          >
            {wasteTypes.map((wasteType) => (
              <option key={wasteType.id} value={wasteType.id}>
                {wasteType.name}
              </option>
            ))}
          </select>
          <small>Hold Ctrl to select multiple waste types.</small>
        </div>

        <button type="submit">
          {editingId ? "Update Collector" : "Add Collector"}
        </button>

        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {message && (
        <p style={{ color: messageType === "success" ? "green" : "red" }}>
          {message}
        </p>
      )}

      <h3>All Collectors</h3>

      <button type="button" onClick={loadCollectors}>
        Refresh List
      </button>

      {loading ? (
        <p>Loading...</p>
      ) : collectors.length === 0 ? (
        <p>No collectors found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Phone</th>
              <th>Collection Area</th>
              <th>Waste Types</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {collectors.map((collector) => (
              <tr key={collector.id}>
                <td>{collector.firstName}</td>
                <td>{collector.lastName}</td>
                <td>{collector.phone}</td>

                <td>
                  {collector.collectionArea
                    ? collector.collectionArea.areaNumber
                    : "-"}
                </td>

                <td>
                  {collector.wasteTypes
                    ?.map((wasteType) => wasteType.name)
                    .join(", ") || "-"}
                </td>

                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(collector)}
                  >
                    Edit
                  </button>
                   
                   <Link to={`/collectors/${collector.id}`}>
                    Details
                   </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(collector.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CollectorsPage;
