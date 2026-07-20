import { useQuery } from '@tanstack/react-query';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { fetchGalleryImages } from '../api/endpoints';

const timeline = [
  { year: '2010', text: 'Grisha Couture founded in Surat with a small embroidery unit.' },
  { year: '2014', text: 'Expanded manufacturing facility and began exporting to the Middle East.' },
  { year: '2018', text: 'Achieved certified exporter status and entered European markets.' },
  { year: '2023', text: 'Serving 30+ countries with a fully modernized production facility.' },
];

export default function About() {
  const { data: storyData } = useQuery({
    queryKey: ['gallery', 'Our Story'],
    queryFn: () => fetchGalleryImages({ category: 'Our Story' }),
  });
  const { data: facilityData } = useQuery({
    queryKey: ['gallery', 'Manufacturing Facility'],
    queryFn: () => fetchGalleryImages({ category: 'Manufacturing Facility' }),
  });

  const storyImage = storyData?.data?.[0]?.image?.url || 'https://placehold.co/800x600/1a1a1a/fff?text=Our+Story';
  const facilityImages = facilityData?.data?.length
    ? facilityData.data.slice(0, 3)
    : [1, 2, 3].map((i) => ({ _id: i, image: { url: `https://placehold.co/600x450/2e2e2e/fff?text=Factory+${i}` } }));

  return (
    <div>
      <SEO title="About Us" description="Learn about Grisha Couture's story, mission, manufacturing facility, and export experience serving global markets." />

      <section className="bg-charcoal text-white py-24">
        <div className="container-lux text-center">
          <p className="text-gold uppercase tracking-widest text-sm mb-3">About Us</p>
          <h1 className="text-4xl md:text-5xl font-display font-semibold">Our Story of Craft & Export Excellence</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-lux grid md:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading eyebrow="Company Story" title="From a Local Workshop to a Global Export House" center={false} />
            <p className="text-charcoal/70 leading-relaxed mb-4">
              Grisha Couture began as a small embroidery workshop in Surat, India — the heart of the country's
              textile industry. Over the years, we have grown into a certified fabric manufacturer and exporter,
              combining skilled craftsmanship with modern machinery to serve wholesale buyers across the globe.
            </p>
            <p className="text-charcoal/70 leading-relaxed">
              Every meter of fabric that leaves our facility passes through rigorous quality control, ensuring our
              international partners receive consistent, premium-grade textiles order after order.
            </p>
          </div>
          <img src={storyImage} alt="Grisha Couture story" className="rounded-2xl shadow-luxury w-full aspect-[4/3] object-cover" />
        </div>
      </section>

      <section className="section bg-beige">
        <div className="container-lux grid md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-2xl shadow-luxury">
            <h3 className="font-display text-2xl mb-3 text-gold">Our Mission</h3>
            <p className="text-charcoal/70 leading-relaxed">
              To deliver premium embroidered fabrics that empower fashion brands and wholesale buyers worldwide with
              reliable quality, competitive pricing, and on-time export fulfillment.
            </p>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-luxury">
            <h3 className="font-display text-2xl mb-3 text-gold">Our Vision</h3>
            <p className="text-charcoal/70 leading-relaxed">
              To become one of India's most trusted fabric export houses, recognized globally for craftsmanship,
              innovation, and sustainable manufacturing practices.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-lux">
          <SectionHeading eyebrow="Our Facility" title="Manufacturing Facility & Quality Control" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilityImages.map((img) => (
              <img key={img._id} src={img.image.url} alt={img.title || 'Manufacturing facility'} className="rounded-2xl shadow-luxury object-cover w-full h-64" />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-beige">
        <div className="container-lux max-w-3xl">
          <SectionHeading eyebrow="Our Journey" title="Company Timeline" />
          <div className="space-y-8">
            {timeline.map((t) => (
              <div key={t.year} className="flex gap-6">
                <div className="text-gold font-display text-2xl w-20 flex-shrink-0">{t.year}</div>
                <p className="text-charcoal/70 border-l border-black/10 pl-6">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
