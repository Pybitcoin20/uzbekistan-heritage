import { useEffect, useState } from "react";
import api from "../services/api";

export default function MapPage() {
  const [nearby, setNearby] = useState([]);

  useEffect(() => {
    api.get("/locations/nearby?lat=41.3111&lng=69.2797").then((res) => setNearby(res.data)).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="silk-card rounded-3xl p-6">
        <h2 className="text-2xl font-semibold">Heritage Map</h2>
        <p className="mt-2 text-sm text-mist/70">
          Map view placeholder with geo-clustered heritage nodes. Nearby results from Tashkent center are listed below.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {nearby.map((item) => (
          <div key={item.id} className="silk-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <span className="text-xs text-silk">{item.distance ? `${Math.round(item.distance)}m` : ""}</span>
            </div>
            <p className="mt-2 text-sm text-mist/80">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
