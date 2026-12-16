
import { Routes, Route } from "react-router";

import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import WasteTypesPage from "./pages/WasteTypesPage";
import CollectionAreasPage from "./pages/CollectionAreasPage";
import ResidentsPage from "./pages/ResidentsPage";
import CollectorsPage from "./pages/CollectorsPage";
import CollectorDetailsPage from "./pages/CollectorDetailsPage";
import CollectionRequestPage from "./pages/CollectionRequestPage";
import CollectionRequestFormPage from "./pages/CollectionRequestFormPage";
import CollectionRequestDetailPage from "./pages/CollectionRequestDetailPage"; 
import ResidentWasteRecordsPage from "./pages/ResidentWasteRecordsPage";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="waste-types" element={<WasteTypesPage />} />
        <Route path="collection-areas" element={<CollectionAreasPage />} />
        <Route path="residents" element={<ResidentsPage />} />
        <Route  path="residents/:houseNumber/waste-records" element={<ResidentWasteRecordsPage />} />
        <Route path="collectors" element={<CollectorsPage />} />
        <Route path="collectors/:id" element={<CollectorDetailsPage />} />
        <Route path="collection-requests" element={<CollectionRequestPage />} />
        <Route path="collection-requests/:id" element={<CollectionRequestDetailPage />} />
        <Route path="collection-requests/new" element={<CollectionRequestFormPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;

