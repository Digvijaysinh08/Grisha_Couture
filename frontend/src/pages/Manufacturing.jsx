import { useQuery } from '@tanstack/react-query';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { fetchGalleryImages } from '../api/endpoints';

const steps = [
  { title: 'Fabric Selection', desc: 'Sourcing premium base fabrics — silk, velvet, georgette, cotton, and more.' },
  { title: 'Embroidery Design', desc: 'In-house designers create original embroidery patterns tailored to trends.' },
  { title: 'Machine Embroidery', desc: 'High-precision computerized embroidery machines execute intricate designs at scale.' },
  { title: 'Hand Work', desc: 'Skilled artisans add hand embellishments — sequins, beadwork, and finishing touches.' },
  { title: 'Quality Check', desc: 'Multi-stage inspection ensures every roll meets international quality benchmarks.' },
  { title: 'Packing', desc: 'Careful packing to protect fabric integrity during international transit.' },
  { title: 'Export Documentation', desc: 'Complete documentation including invoices, certificates, and compliance paperwork.' },
  { title: 'Shipping', desc: 'Reliable logistics partners ensure timely delivery to ports worldwide.' },
];

export default function Manufacturing() {
  const { data } = useQuery({
    queryKey: ['gallery', 'Factory Gallery'],
    queryFn: () => fetchGalleryImages({ category: 'Factory Gallery' }),
  });

  const galleryImages = data?.data?.length
    ? data.data.slice(0, 4)
    : [1, 2, 3, 4].map((i) => ({ _id: i, image: { url: `https://placehold.co/400x400/2e2e2e/fff?text=Factory+${i}` } }));

  return (
    <div>
      <SEO title="Manufacturing Process" description="Explore Grisha Couture's complete embroidery fabric manufacturing process, from fabric selection to export shipping." />

      <section className="bg-charcoal text-white py-24">
        <div className="container-lux text-center">
          <p className="text-gold uppercase tracking-widest text-sm mb-3">Manufacturing</p>
          <h1 className="text-4xl md:text-5xl font-display font-semibold">Our Manufacturing Process</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-lux">
          <SectionHeading eyebrow="Step by Step" title="From Raw Fabric to Export-Ready Product" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="bg-white rounded-2xl p-8 shadow-luxury relative">
                <span className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center font-display">{i + 1}</span>
                <h3 className="font-display text-lg mb-2 mt-2">{s.title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-beige">
        <div className="container-lux">
          <SectionHeading eyebrow="Inside Our Factory" title="Factory Gallery" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img) => (
              <img key={img._id} src={img.image.url} alt={img.title || 'Factory'} className="rounded-2xl shadow-luxury object-cover w-full h-full aspect-square" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
