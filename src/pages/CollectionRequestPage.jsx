
import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getAllCollectionRequests,
  getCollectionRequestsByStatus,
} from "../services/collectionRequestService";

function CollectionRequestPage() {
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRequests = async () => {
      setLoading(true);
      setError("");

      try {
        const response =
          status === "ALL"
            ? await getAllCollectionRequests()
            : await getCollectionRequestsByStatus(status);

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

    loadRequests();
  }, [status]);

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

  return (
    <div style={{ padding: "24px" }}>
      <h1>Collection Requests</h1>

      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="statusFilter">Filter by status: </label>

        <select
          id="statusFilter"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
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
