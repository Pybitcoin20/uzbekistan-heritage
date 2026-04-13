export default function LocationCard({ location }) {
  return (
    <div className="silk-card rounded-2xl p-5">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{location.name}</h3>
          <p className="text-sm text-mist/70">{location.city}, {location.region}</p>
        </div>
        <span className="rounded-full bg-azure/20 px-3 py-1 text-sm text-azure">{location.rating}</span>
      </div>
      <p className="mt-3 text-sm text-mist/80">{location.description}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-mist/60">
        <span>{location.category}</span>
        <span>Heritage Spotlight</span>
      </div>
    </div>
  );
}
