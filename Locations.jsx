import { useEffect, useState } from "react";
import api from "../services/api";
import LocationCard from "../components/LocationCard";

export default function Locations() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    api.get("/locations").then((res) => setLocations(res.data)).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="silk-card rounded-3xl p-6">
        <h2 className="text-2xl font-semibold">Heritage Locations</h2>
        <p className="mt-2 text-sm text-mist/70">
          Handpicked heritage and cultural landmarks across Uzbekistan.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {locations.map((location) => (
          <LocationCard key={location.id} location={location} />
        ))}
      </div>
    </div>
  );
}
