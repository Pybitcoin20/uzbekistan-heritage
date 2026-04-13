import { useEffect, useState } from "react";
import api from "../services/api";

export default function Plov() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/plov?region=Tashkent&time=12:30").then((res) => setItems(res.data)).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="silk-card rounded-3xl p-6">
        <h2 className="text-2xl font-semibold">Plov Radar</h2>
        <p className="mt-2 text-sm text-mist/70">
          Smart ranking based on region, rating, and ideal time window.
        </p>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={item.id} className="silk-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
            <div>
              <p className="text-xs uppercase text-silk">#{index + 1} Ranked</p>
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <p className="text-sm text-mist/70">{item.region} · Best time {item.best_time}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-mist/70">Rating</p>
              <p className="text-xl font-semibold text-white">{item.rating}</p>
              <p className="text-xs text-mist/60">{item.avg_wait_mins} min wait</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
