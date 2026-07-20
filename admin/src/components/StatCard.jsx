export default function StatCard({ icon: Icon, label, value, accent = 'text-gold' }) {
  return (
    <div className="card flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl bg-beige flex items-center justify-center text-2xl ${accent}`}>
        <Icon />
      </div>
      <div>
        <p className="text-2xl font-semibold">{value}</p>
        <p className="text-sm text-charcoal/50">{label}</p>
      </div>
    </div>
  );
}
