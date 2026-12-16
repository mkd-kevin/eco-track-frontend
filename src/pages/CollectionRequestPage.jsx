
import { useEffect, useState } from "react";
import { Link } from "react-router";

import {
  getAllCollectionRequests,
  getCollectionRequestsByStatus,
  getCollectionRequestsBetweenDates,
  updateCollectionRequestStatus,
  deleteCollectionRequest,
} from "../services/collectionRequestService";

function CollectionRequestPage() {
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState("ALL");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [appliedStartDate, setAppliedStartDate] = useState("");
  const [appliedEndDate, setAppliedEndDate] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const loadRequests = async () => {
    setLoading(true);
    setError("");

    try {
      let response;

      if (appliedStartDate && appliedEndDate) {
        response = await getCollectionRequestsBetweenDates(
          appliedStartDate,
          appliedEndDate
        );
      } else if (status === "ALL") {
        response = await getAllCollectionRequests();
      } else {
        response = await getCollectionRequestsByStatus(status);
      }

      setRequests(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Could not load collection requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, [status, appliedStartDate, appliedEndDate]);

  const handleDateSearch = (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!startDate || !endDate) {
      setError("Please select both start date and end date.");
      return;
    }

    if (startDate > endDate) {
      setError("Start date cannot be after end date.");
      return;
    }

    setAppliedStartDate(startDate);
    setAppliedEndDate(endDate);
  };

  const handleClearDates = () => {
    setStartDate("");
    setEndDate("");
    setAppliedStartDate("");
    setAppliedEndDate("");
    setStatus("ALL");
    setMessage("");
    setError("");
  };

  const getStatusStyle = (requestStatus) => {
    const colors = {
      SUBMITTED: { background: "#fff0cc", color: "#9a6700" },
      ASSIGNED: { background: "#dbeafe", color: "#1d4ed8" },
      COLLECTED: { background: "#dcfce7", color: "#15803d" },
      CANCELLED: { background: "#fee2e2", color: "#b91c1c" },
    };

    return {
      ...colors[requestStatus],
      padding: "5px 10px",
      borderRadius: "5px",
      fontWeight: "bold",
    };
  };

  const handleStatusChange = async (requestId, newStatus) => {
    setMessage("");
    setMessageType("");

    try {
      const response = await updateCollectionRequestStatus(
        requestId,
        newStatus
      );

      setMessage(
        typeof response.data === "string"
          ? response.data
          : response.data?.message || "Request status updated successfully."
      );
      setMessageType("success");

      await loadRequests();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Could not update request status."
      );
      setMessageType("error");
    }
  };

  const handleDelete = async (requestId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this collection request?"
    );

    if (!confirmed) return;

    setMessage("");
    setMessageType("");

    try {
      const response = await deleteCollectionRequest(requestId);

      setMessage(
        typeof response.data === "string"
          ? response.data
          : response.data?.message || "Collection request deleted successfully."
      );
      setMessageType("success");

      await loadRequests();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Could not delete collection request."
      );
      setMessageType("error");
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1>Collection Requests</h1>

      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="statusFilter">Filter by status: </label>

        <select
          id="statusFilter"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setAppliedStartDate("");
            setAppliedEndDate("");
            setMessage("");
          }}
          style={{ padding: "8px", marginLeft: "8px" }}
        >
          <option value="ALL">All</option>
          <option value="SUBMITTED">SUBMITTED</option>
          <option value="ASSIGNED">ASSIGNED</option>
          <option value="COLLECTED">COLLECTED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>

        <Link
          to="/collection-requests/new"
          style={{
            marginLeft: "20px",
            padding: "9px 14px",
            background: "#15803d",
            color: "white",
            textDecoration: "none",
            borderRadius: "5px",
          }}
        >
          + New collection request
        </Link>
      </div>

      <h3>Filter Collection Requests by Date</h3>

      <form
        onSubmit={handleDateSearch}
        style={{ marginBottom: "20px" }}
      >
        <label htmlFor="startDate">Start Date: </label>
        <input
          id="startDate"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
        />

        <label htmlFor="endDate" style={{ marginLeft: "12px" }}>
          End Date:
        </label>
        <input
          id="endDate"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          required
        />

        <button type="submit" style={{ marginLeft: "12px" }}>
          Search
        </button>

        <button
          type="button"
          onClick={handleClearDates}
          style={{ marginLeft: "8px" }}
        >
          Show All
        </button>
      </form>

      {message && (
        <p
          style={{
            color: messageType === "success" ? "green" : "red",
            fontWeight: "bold",
          }}
        >
          {String(message)}
        </p>
      )}

      {loading && <p>Loading collection requests...</p>}

      {error && (
        <p style={{ color: "red" }}>
          {String(error)}
        </p>
      )}

      {!loading && !error && requests.length === 0 && (
        <p>No collection requests found.</p>
      )}

      {!loading && !error && requests.length > 0 && (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "15px",
          }}
        >
          <thead>
            <tr style={{ background: "#f1f5f9" }}>
              <th style={cellStyle}>Request Date</th>
              <th style={cellStyle}>Resident</th>
              <th style={cellStyle}>Collector</th>
              <th style={cellStyle}>Location</th>
              <th style={cellStyle}>Status</th>
              <th style={cellStyle}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr key={request.id}>
                <td style={cellStyle}>
                  <Link to={`/collection-requests/${request.id}`}>
                    {request.requestDate}
                  </Link>
                </td>

                <td style={cellStyle}>
                  {request.resident?.firstName || "N/A"}
                </td>

                <td style={cellStyle}>
                  {request.collector?.firstName || "N/A"}
                </td>

                <td style={cellStyle}>{request.location}</td>

                <td style={cellStyle}>
                  <span style={getStatusStyle(request.status)}>
                    {request.status}
                  </span>
                </td>

                <td style={cellStyle}>
                  {request.status === "SUBMITTED" && (
                    <>
                      <button
                        onClick={() =>
                          handleStatusChange(request.id, "ASSIGNED")
                        }
                      >
                        ASSIGNED
                      </button>

                      <button
                        onClick={() =>
                          handleStatusChange(request.id, "CANCELLED")
                        }
                        style={{ marginLeft: "5px" }}
                      >
                        CANCELLED
                      </button>
                    </>
                  )}

                  {request.status === "ASSIGNED" && (
                    <>
                      <button
                        onClick={() =>
                          handleStatusChange(request.id, "COLLECTED")
                        }
                      >
                        COLLECTED
                      </button>

                      <button
                        onClick={() =>
                          handleStatusChange(request.id, "CANCELLED")
                        }
                        style={{ marginLeft: "5px" }}
                      >
                        CANCELLED
                      </button>
                    </>
                  )}

                  <button
                    onClick={() => handleDelete(request.id)}
                    style={{
                      marginLeft: "5px",
                      background: "#b91c1c",
                      color: "white",
                    }}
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

const cellStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "left",
};

export default CollectionRequestPage;
