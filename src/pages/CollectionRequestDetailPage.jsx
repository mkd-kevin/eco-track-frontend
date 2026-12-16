
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import { getCollectionRequestById } from "../services/collectionRequestService";
import { createWasteRecord } from "../services/wasteRecordService";

function CollectionRequestDetailPage() {
  const { id } = useParams();

  const [request, setRequest] = useState(null);
  const [form, setForm] = useState({
    materialName: "",
    notes: "",
    weightKg: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const loadRequest = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getCollectionRequestById(id);
        setRequest(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Could not load collection request."
        );
      } finally {
        setLoading(false);
      }
    };

    loadRequest();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    try {
      const data = {
        materialName: form.materialName,
        notes: form.notes,
        weightKg: Number(form.weightKg),
      };

      const response = await createWasteRecord(id, data);

      setMessage(
        typeof response.data === "string"
          ? response.data
          : response.data?.message || "Waste record saved successfully"
      );

      setMessageType("success");

      setForm({
        materialName: "",
        notes: "",
        weightKg: "",
      });
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Could not save waste record."
      );
      setMessageType("error");
    }
  };

  if (loading) {
    return <p>Loading collection request...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{String(error)}</p>;
  }

  if (!request) {
    return <p>Collection request not found.</p>;
  }

  return (
    <div style={{ padding: "24px" }}>
      <h1>Collection Request Details</h1>

      <p><strong>Request Date:</strong> {request.requestDate}</p>
      <p>
        <strong>Resident:</strong>{" "}
        {request.resident?.firstName} {request.resident?.lastName}
      </p>
      <p>
        <strong>Collector:</strong>{" "}
        {request.collector?.firstName} {request.collector?.lastName}
      </p>
      <p><strong>Location:</strong> {request.location}</p>
      <p><strong>Status:</strong> {request.status}</p>

      <hr />

      <h2>Add Waste Record</h2>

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

      {request.status === "COLLECTED" ? (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label htmlFor="materialName">Material Name</label>
            <br />
            <input
              id="materialName"
              name="materialName"
              type="text"
              value={form.materialName}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label htmlFor="notes">Notes</label>
            <br />
            <textarea
              id="notes"
              name="notes"
              value={form.notes}
              onChange={handleChange}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label htmlFor="weightKg">Weight (kg)</label>
            <br />
            <input
              id="weightKg"
              name="weightKg"
              type="number"
              min="1"
              value={form.weightKg}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit">Save Waste Record</button>
        </form>
      ) : (
        <p>
          Waste records are only for COLLECTED collection requests
        </p>
      )}

      <p style={{ marginTop: "20px" }}>
        <Link
          to={`/residents/${encodeURIComponent(
            request.resident.houseNumber
          )}/waste-records`}
        >
          See all the waste records of this resident
        </Link>
      </p>

      <Link to="/collection-requests">Back to Collection Requests</Link>
    </div>
  );
}

export default CollectionRequestDetailPage;
