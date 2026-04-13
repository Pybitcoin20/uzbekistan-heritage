import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import MapPage from "./pages/Map";
import Locations from "./pages/Locations";
import Plov from "./pages/Plov";
import Bookings from "./pages/Bookings";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/plov" element={<Plov />} />
        <Route path="/bookings" element={<Bookings />} />
      </Routes>
    </Layout>
  );
}
