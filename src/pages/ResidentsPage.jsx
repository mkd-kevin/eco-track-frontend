
import { useEffect, useState } from "react";

import {
  getAllResidents,
  createResident,
  updateResident,
  deleteResident,
  findResidentsByLastName,
} from "../services/residentService";

import { readError } from "../api/api";

function ResidentsPage() {
  const [residents, setResidents] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [houseNumber, setHouseNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    loadResidents();
  }, []);

  async function loadResidents() {
    setLoading(true);

    try {
      const response = await getAllResidents();
      setResidents(response.data);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch() {
    if (!searchText.trim()) {
      setMessage("Please enter a last name to search.");
      setMessageType("error");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await findResidentsByLastName(searchText.trim());
      setResidents(response.data);
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleShowAll() {
    setSearchText("");
    setMessage("");
    await loadResidents();
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const data = {
      firstName,
      lastName,
      houseNumber,
      phone,
      email,
    };

    try {
      let response;

      if (editingId) {
        response = await updateResident(editingId, data);
      } else {
        response = await createResident(data);
      }

      setMessage(response.data);
      setMessageType("success");

      clearForm();
      setSearchText("");

      await loadResidents();
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  function handleEdit(resident) {
    setEditingId(resident.id);
    setFirstName(resident.firstName || "");
    setLastName(resident.lastName || "");
    setHouseNumber(resident.houseNumber || "");
    setPhone(resident.phone || "");
    setEmail(resident.email || "");
    setMessage("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this resident?")) {
      return;
    }

    try {
      const response = await deleteResident(id);

      setMessage(response.data);
      setMessageType("success");

      await loadResidents();
    } catch (error) {
      setMessage(readError(error));
      setMessageType("error");
    }
  }

  function clearForm() {
    setEditingId(null);
    setFirstName("");
    setLastName("");
    setHouseNumber("");
    setPhone("");
    setEmail("");
  }

  function cancelEdit() {
    clearForm();
    setMessage("");
  }

  return (
    <div>
      <h2>Residents</h2>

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
          <label htmlFor="houseNumber">House number:</label>
          <input
            id="houseNumber"
            type="text"
            value={houseNumber}
            onChange={(event) => setHouseNumber(event.target.value)}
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
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <button type="submit">
          {editingId ? "Update Resident" : "Add Resident"}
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

      <h3>All Residents</h3>

      <div>
        <label htmlFor="searchText">Search by lastName: </label>
        <input
          id="searchText"
          type="text"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <button type="button" onClick={handleSearch}>
          Search
        </button>

        <button type="button" onClick={handleShowAll}>
          Show all
        </button>
      </div>

      <br />

      {loading ? (
        <p>Loading...</p>
      ) : residents.length === 0 ? (
        <p>No resident found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>House Number</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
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
                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(resident)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(resident.id)}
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

export default ResidentsPage;
