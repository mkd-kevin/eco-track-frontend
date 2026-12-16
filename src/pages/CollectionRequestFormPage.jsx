
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";

import {
  getAllResidents,
} from "../services/residentService";

import {
  getAllCollectors,
} from "../services/collectorService";

import {
  createCollectionRequest,
} from "../services/collectionRequestService";

function CollectionRequestFormPage() {
  const navigate = useNavigate();

  const [residents, setResidents] = useState([]);
  const [collectors, setCollectors] = useState([]);

  const [form, setForm] = useState({
    residentId: "",
    collectorId: "",
    requestDate: "",
    location: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [residentResponse, collectorResponse] =
          await Promise.all([
            getAllResidents(),
            getAllCollectors(),
          ]);

        setResidents(residentResponse.data);
        setCollectors(collectorResponse.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Could not load residents and collectors."
        );
      }
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const requestData = {
      requestDate: form.requestDate,
      location: form.location,
      resident: {
        id: form.residentId,
      },
      collector: {
        id: form.collectorId,
      },
    };

    try {
      await createCollectionRequest(requestData);
      navigate("/collection-requests");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Could not create collection request."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px", maxWidth: "650px", margin: "auto" }}>
      <h1>New Collection Request</h1>

      <p>
        Create a new waste collection request.
      </p>

      {error && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          {String(error)}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Resident</label>
          <br />

          <select
            name="residentId"
            value={form.residentId}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">Select a resident</option>

            {residents.map((resident) => (
              <option key={resident.id} value={resident.id}>
                {resident.firstName} {resident.lastName}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Collector</label>
          <br />

          <select
            name="collectorId"
            value={form.collectorId}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">Select a collector</option>

            {collectors.map((collector) => (
              <option key={collector.id} value={collector.id}>
                {collector.firstName} {collector.lastName}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Request Date</label>
          <br />

          <input
            type="date"
            name="requestDate"
            value={form.requestDate}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Location</label>
          <br />

          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Enter collection location"
            required
            style={inputStyle}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Collection Request"}
        </button>

        <Link
          to="/collection-requests"
          style={{ marginLeft: "15px" }}
        >
          Cancel
        </Link>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "6px",
  boxSizing: "border-box",
};

export default CollectionRequestFormPage;
