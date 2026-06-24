import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import RepositoryDetails from "./pages/RepositoryDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/repo/:username/:repoName" element={<RepositoryDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;