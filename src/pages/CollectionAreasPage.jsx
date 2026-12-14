
import { useEffect, useState } from "react";

import {
  getAllCollectionAreas,
  getFreeCollectionAreas,
  createCollectionArea,
  updateCollectionArea,
  deleteCollectionArea,
} from "../services/collectionAreaService";

import { readError } from "../api/api";

function CollectionAreasPage() {
  const [collectionAreas, setCollectionAreas] = useState([]);
  const [areaNumber, setAreaNumber] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCollectionAreas("all");
  }, []);

  async function loadCollectionAreas(filter = activeFilter) {
    setLoading(true);

    try {
      const response =
        filter === "free"
          ? await getFreeCollectionAreas()
          : await getAllCollectionAreas();

      setCollectionAreas(response.data);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleFilter(filter) {
    setActiveFilter(filter);
    await loadCollectionAreas(filter);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const data = {
      areaNumber: Number(areaNumber),
      name,
    };

    try {
      let response;

      if (editingId) {
        response = await updateCollectionArea(editingId, data);
      } else {
        response = await createCollectionArea(data);
      }

      setMessage(response.data);
      setMessageType("success");
      setAreaNumber("");
      setName("");
      setEditingId(null);

      await loadCollectionAreas(activeFilter);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  function handleEdit(collectionArea) {
    setEditingId(collectionArea.id);
    setAreaNumber(String(collectionArea.areaNumber));
    setName(collectionArea.name);
    setMessage("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this collection area?")) {
      return;
    }

    try {
      const response = await deleteCollectionArea(id);

      setMessage(response.data);
      setMessageType("success");

      await loadCollectionAreas(activeFilter);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setAreaNumber("");
    setName("");
    setMessage("");
  }

  return (
    <div>
      <h2>Collection Areas</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="areaNumber">Area number:</label>

        <input
          id="areaNumber"
          type="number"
          min="1"
          value={areaNumber}
          onChange={(event) => setAreaNumber(event.target.value)}
          required
        />

        <label htmlFor="areaName">Area name:</label>

        <input
          id="areaName"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <button type="submit">
          {editingId ? "Update Collection Area" : "Add Collection Area"}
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

      <h3>
        {activeFilter === "all"
          ? "All Collection Areas"
          : "Free Collection Areas"}
      </h3>

      <button
        type="button"
        onClick={() => handleFilter("all")}
      >
        All Collection Areas
      </button>

      <button
        type="button"
        onClick={() => handleFilter("free")}
      >
        Free Collection Areas
      </button>

      <button
        type="button"
        onClick={() => loadCollectionAreas(activeFilter)}
      >
        Refresh List
      </button>

      {loading ? (
        <p>Loading...</p>
      ) : collectionAreas.length === 0 ? (
        <p>No collection areas found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Area Number</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {collectionAreas.map((collectionArea) => (
              <tr key={collectionArea.id}>
                <td>{collectionArea.areaNumber}</td>
                <td>{collectionArea.name}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(collectionArea)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(collectionArea.id)}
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

export default CollectionAreasPage;
