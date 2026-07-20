export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="text-gold uppercase tracking-widest text-xs mb-3">{eyebrow}</p>}
      <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">{title}</h2>
      {subtitle && <p className="text-charcoal/60">{subtitle}</p>}
    </div>
  );
}
