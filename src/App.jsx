
import { Routes, Route } from "react-router";

import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import WasteTypesPage from "./pages/WasteTypesPage";
import CollectionAreasPage from "./pages/CollectionAreasPage";
import ResidentsPage from "./pages/ResidentsPage";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="waste-types" element={<WasteTypesPage />} />
        <Route path="collection-areas" element={<CollectionAreasPage />} />
        <Route path="residents" element={<ResidentsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
