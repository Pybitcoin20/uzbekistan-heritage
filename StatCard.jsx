export default function StatCard({ label, value, detail }) {
  return (
    <div className="silk-card rounded-2xl p-5">
      <p className="text-sm text-mist/70">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs text-silk/80">{detail}</p>
    </div>
  );
}
