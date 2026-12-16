export default function GlowCard({ title, desc, icon, index = 0 }) {
  return (
    <div className="card group relative overflow-hidden" data-reveal style={{ '--i': index }}>
      <div className="mb-3 text-signal">{icon}</div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
