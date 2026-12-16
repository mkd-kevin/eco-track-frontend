import { useEffect, useState } from "react";

import { getAllResidents } from "../services/residentService";
import { getAllCollectors } from "../services/collectorService";
import { getFreeCollectionAreas } from "../services/collectionAreaService";
import { getCollectionRequestStats } from "../services/collectionRequestService";

function HomePage() {
  const [stats, setStats] = useState({
    residents: 0,
    collectors: 0,
    freeAreas: 0,
    SUBMITTED: 0,
    ASSIGNED: 0,
    COLLECTED: 0,
    CANCELLED: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [
          residentsResponse,
          collectorsResponse,
          areasResponse,
          requestsResponse,
        ] = await Promise.all([
          getAllResidents(),
          getAllCollectors(),
          getFreeCollectionAreas(),
          getCollectionRequestStats(),
        ]);

        const requestStats = Object.fromEntries(requestsResponse.data);
        console.log("Collection request statistics:", requestStats);

        setStats({
          residents: residentsResponse.data.length,
          collectors: collectorsResponse.data.length,
          freeAreas: areasResponse.data.length,
          SUBMITTED: requestStats.SUBMITTED || 0,
          ASSIGNED: requestStats.ASSIGNED || 0,
          COLLECTED: requestStats.COLLECTED || 0,
          CANCELLED: requestStats.CANCELLED || 0,
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Could not load dashboard statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div>
      <h2>Welcome to EcoTrack</h2>

      <p>
        EcoTrack is a smart waste collection and recycling
        platform that connects residents with waste collectors.
        Residents can submit collection requests, and collectors
        can record the waste materials collected.
      </p>

      <h2>Dashboard Statistics</h2>

      {loading && <p>Loading dashboard statistics...</p>}

      {error && <p style={{ color: "red" }}>{String(error)}</p>}

      {!loading && !error && (
        <>
          <div className="dashboard-grid">
            <div className="dashboard-card">
              <h3>Total Residents</h3>
              <p>{stats.residents}</p>
            </div>

            <div className="dashboard-card">
              <h3>Total Collectors</h3>
              <p>{stats.collectors}</p>
            </div>

            <div className="dashboard-card">
              <h3>Free Collection Areas</h3>
              <p>{stats.freeAreas}</p>
            </div>
          </div>

          <h2>Collection Request Statistics</h2>

          <div className="dashboard-grid">
            {["SUBMITTED", "ASSIGNED", "COLLECTED", "CANCELLED"].map(
              (status) => (
                <div className="dashboard-card" key={status}>
                  <h3>{status}</h3>
                  <p>{stats[status]}</p>
                </div>
              )
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default HomePage;