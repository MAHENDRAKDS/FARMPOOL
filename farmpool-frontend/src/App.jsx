import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import FarmerDashboard from "./pages/FarmerDashboard";
import EquipmentDashboard from "./pages/EquipmentDashboard";
import StorageDashboard from "./pages/StorageDashboard";
import Register from "./pages/Register";
import Login from "./pages/Login.jsx";

import ResourceMap from "./components/ResourceMap.jsx";


function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        <Route path="/dashboard" element={<FarmerDashboard />} />
        <Route path="/owner-dashboard" element={<EquipmentDashboard />} />
        <Route path="/storage" element={<StorageDashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/map" element={<ResourceMap />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;