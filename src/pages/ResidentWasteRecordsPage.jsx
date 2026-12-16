
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getWasteRecordsByResident } from "../services/wasteRecordService";

function ResidentWasteRecordsPage() {
  const { houseNumber } = useParams();

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRecords = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getWasteRecordsByResident(houseNumber);
        setRecords(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Could not load waste records."
        );
      } finally {
        setLoading(false);
      }
    };

    loadRecords();
  }, [houseNumber]);

  return (
    <div style={{ padding: "24px" }}>
      <h1>Resident Waste Record History</h1>

      <p>
        <strong>House Number:</strong> {houseNumber}
      </p>

      {loading && <p>Loading waste records...</p>}

      {error && (
        <p style={{ color: "red" }}>{String(error)}</p>
      )}

      {!loading && !error && records.length === 0 && (
        <p>No waste records found for this resident.</p>
      )}

      {!loading && !error && records.length > 0 && (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr style={{ background: "#f1f5f9" }}>
              <th style={cellStyle}>Recorded Date</th>
              <th style={cellStyle}>Material Name</th>
              <th style={cellStyle}>Notes</th>
              <th style={cellStyle}>Weight (kg)</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record) => (
              <tr key={record.id}>
                <td style={cellStyle}>{record.recordedDate}</td>
                <td style={cellStyle}>{record.materialName}</td>
                <td style={cellStyle}>{record.notes || "N/A"}</td>
                <td style={cellStyle}>{record.weightKg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p style={{ marginTop: "20px" }}>
        <Link to="/residents">Back to Residents</Link>
      </p>
    </div>
  );
}

const cellStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "left",
};

export default ResidentWasteRecordsPage;
