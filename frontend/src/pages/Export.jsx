import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';

const countries = ['USA', 'UK', 'UAE', 'Saudi Arabia', 'Germany', 'France', 'South Africa', 'Australia', 'Canada', 'Italy'];

export default function Export() {
  return (
    <div>
      <SEO title="Export" description="Grisha Couture's export process, countries served, packaging, logistics, and payment terms for wholesale buyers." />

      <section className="bg-charcoal text-white py-24">
        <div className="container-lux text-center">
          <p className="text-gold uppercase tracking-widest text-sm mb-3">Export</p>
          <h1 className="text-4xl md:text-5xl font-display font-semibold">Global Export Operations</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-lux">
          <SectionHeading eyebrow="Reach" title="Countries We Serve" />
          <div className="flex flex-wrap justify-center gap-3">
            {countries.map((c) => (
              <span key={c} className="px-5 py-2 rounded-full border border-black/10 text-sm uppercase tracking-wide">{c}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-beige grid md:grid-cols-2 gap-8 container-lux">
        <div className="bg-white p-10 rounded-2xl shadow-luxury">
          <h3 className="font-display text-xl mb-3 text-gold">Export Process</h3>
          <p className="text-charcoal/70 leading-relaxed">
            Quote confirmation, sample approval, production, quality inspection, documentation, and container
            loading — a streamlined process built for wholesale reliability.
          </p>
        </div>
        <div className="bg-white p-10 rounded-2xl shadow-luxury">
          <h3 className="font-display text-xl mb-3 text-gold">Packaging & Shipping</h3>
          <p className="text-charcoal/70 leading-relaxed">
            Moisture-proof packaging, roll protection, and container loading optimized for long-distance shipping
            via sea and air freight.
          </p>
        </div>
        <div className="bg-white p-10 rounded-2xl shadow-luxury">
          <h3 className="font-display text-xl mb-3 text-gold">Certificates</h3>
          <p className="text-charcoal/70 leading-relaxed">
            Certificate of Origin, quality certifications, and compliance documentation provided with every export
            shipment.
          </p>
        </div>
        <div className="bg-white p-10 rounded-2xl shadow-luxury">
          <h3 className="font-display text-xl mb-3 text-gold">Payment Terms</h3>
          <p className="text-charcoal/70 leading-relaxed">
            Flexible terms including T/T advance, LC at sight, and negotiable terms for long-term partners.
          </p>
        </div>
      </section>
    </div>
  );
}
