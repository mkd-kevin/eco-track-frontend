
import { useEffect, useState } from "react";

import {
  getAllWasteTypes,
  createWasteType,
  updateWasteType,
  deleteWasteType,
} from "../services/wasteTypeService";

import { readError } from "../api/api";

function WasteTypesPage() {
  const [wasteTypes, setWasteTypes] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    loadWasteTypes();
  }, []);

  async function loadWasteTypes() {
    try {
      const response = await getAllWasteTypes();
      setWasteTypes(response.data);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const data = { name };

    try {
      let response;

      if (editingId) {
        response = await updateWasteType(editingId, data);
      } else {
        response = await createWasteType(data);
      }

      setMessage(response.data);
      setMessageType("success");
      setName("");
      setEditingId(null);

      const refreshed = await getAllWasteTypes();
      setWasteTypes(refreshed.data);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  function handleEdit(wasteType) {
    setEditingId(wasteType.id);
    setName(wasteType.name);
    setMessage("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this waste type?")) {
      return;
    }

    try {
      const response = await deleteWasteType(id);

      setMessage(response.data);
      setMessageType("success");

      const refreshed = await getAllWasteTypes();
      setWasteTypes(refreshed.data);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setName("");
    setMessage("");
  }

  return (
    <div>
      <h2>Waste Types</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="wasteName">Waste type name:</label>

        <input
          id="wasteName"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <button type="submit">
          {editingId ? "Update Waste Type" : "Add Waste Type"}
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

      <h3>All Waste Types</h3>

      <button type="button" onClick={loadWasteTypes}>
        Refresh List
      </button>

      {wasteTypes.length === 0 ? (
        <p>No waste types found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {wasteTypes.map((wasteType) => (
              <tr key={wasteType.id}>
                <td>{wasteType.name}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(wasteType)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(wasteType.id)}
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

export default WasteTypesPage;
