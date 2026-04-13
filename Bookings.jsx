import { useState } from "react";
import api, { setAuthToken } from "../services/api";

export default function Bookings() {
  const [token, setToken] = useState("");
  const [payload, setPayload] = useState({
    locationId: "",
    bookingDate: "",
    guests: 2
  });
  const [response, setResponse] = useState(null);

  const submit = async (event) => {
    event.preventDefault();
    setAuthToken(token);
    const res = await api.post("/bookings", payload);
    setResponse(res.data);
  };

  return (
    <div className="space-y-6">
      <div className="silk-card rounded-3xl p-6">
        <h2 className="text-2xl font-semibold">Bookings</h2>
        <p className="mt-2 text-sm text-mist/70">Create a new booking with your auth token.</p>
      </div>
      <form onSubmit={submit} className="silk-card space-y-4 rounded-2xl p-6">
        <input
          className="w-full rounded-xl border border-azure/30 bg-night/80 px-4 py-2 text-sm"
          placeholder="JWT token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <input
          className="w-full rounded-xl border border-azure/30 bg-night/80 px-4 py-2 text-sm"
          placeholder="Location ID"
          value={payload.locationId}
          onChange={(e) => setPayload({ ...payload, locationId: e.target.value })}
        />
        <input
          type="date"
          className="w-full rounded-xl border border-azure/30 bg-night/80 px-4 py-2 text-sm"
          value={payload.bookingDate}
          onChange={(e) => setPayload({ ...payload, bookingDate: e.target.value })}
        />
        <input
          type="number"
          min={1}
          className="w-full rounded-xl border border-azure/30 bg-night/80 px-4 py-2 text-sm"
          value={payload.guests}
          onChange={(e) => setPayload({ ...payload, guests: Number(e.target.value) })}
        />
        <button className="rounded-full bg-azure px-6 py-2 text-sm font-semibold text-white" type="submit">
          Create Booking
        </button>
      </form>
      {response && (
        <pre className="silk-card rounded-2xl p-4 text-xs text-silk">
          {JSON.stringify(response, null, 2)}
        </pre>
      )}
    </div>
  );
}
