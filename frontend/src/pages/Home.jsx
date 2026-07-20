import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { FaCertificate, FaGlobeAmericas, FaTags, FaGem, FaBolt, FaCogs, FaChevronDown } from 'react-icons/fa';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import BlogCard from '../components/BlogCard';
import TestimonialCard from '../components/TestimonialCard';
import Loader from '../components/Loader';
import { fetchProducts, fetchBlogs, fetchTestimonials } from '../api/endpoints';

const features = [
  { icon: FaCertificate, title: 'Certified Exporter', desc: 'Fully compliant with international export & quality standards.' },
  { icon: FaGlobeAmericas, title: 'Worldwide Shipping', desc: 'Serving wholesale buyers across 30+ countries.' },
  { icon: FaTags, title: 'Wholesale Prices', desc: 'Competitive factory-direct pricing for bulk orders.' },
  { icon: FaGem, title: 'Premium Quality', desc: 'Meticulous quality control on every roll of fabric.' },
  { icon: FaBolt, title: 'Fast Production', desc: 'Efficient in-house manufacturing to meet tight deadlines.' },
  { icon: FaCogs, title: 'Custom Manufacturing', desc: 'Bespoke embroidery designs tailored to your brand.' },
];

const stats = [
  { label: 'Countries Served', value: '30+' },
  { label: 'Years Experience', value: '15+' },
  { label: 'Satisfied Buyers', value: '500+' },
  { label: 'Design Collections', value: '120+' },
];

const faqs = [
  { q: 'What is your minimum order quantity (MOQ)?', a: 'MOQ varies by fabric type, typically starting from 200-500 meters per design. Contact us for exact requirements on your selected fabric.' },
  { q: 'Do you provide fabric samples?', a: 'Yes, we offer sample swatches and cut lengths for quality evaluation before placing bulk orders.' },
  { q: 'Which countries do you export to?', a: 'We export to buyers across North America, Europe, the Middle East, Africa, and Asia.' },
  { q: 'What are your payment terms?', a: 'We accept T/T, LC, and other standard international trade payment terms, discussed during the quotation process.' },
];

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-black/10 py-5">
      <button className="w-full flex items-center justify-between text-left" onClick={() => setOpen(!open)}>
        <span className="font-medium">{item.q}</span>
        <FaChevronDown className={`transition-transform ${open ? 'rotate-180' : ''} text-gold`} />
      </button>
      {open && <p className="mt-3 text-charcoal/60 text-sm leading-relaxed">{item.a}</p>}
    </div>
  );
}

export default function Home() {
  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: () => fetchProducts({ featured: 'true', limit: 8 }),
  });

  const { data: blogsData, isLoading: blogsLoading } = useQuery({
    queryKey: ['blogs', 'latest'],
    queryFn: () => fetchBlogs({ limit: 3 }),
  });

  const { data: testimonialsData, isLoading: testimonialsLoading } = useQuery({
    queryKey: ['testimonials'],
    queryFn: fetchTestimonials,
  });

  return (
    <div>
      <SEO
        title="Premium Embroidery Fabric Manufacturer & Exporter"
        description="Grisha Couture supplies high-quality embroidered fabrics to wholesale buyers worldwide, direct from our certified manufacturing facility in Surat, India."
      />

      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden bg-charcoal">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          poster="https://placehold.co/1920x1080/1a1a1a/fff?text=Grisha+Couture"
        >
          <source src="/hero-fabric.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent" />

        <div className="container-lux relative z-10 text-white">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="uppercase tracking-widest text-gold text-sm mb-4"
          >
            Manufactured in Surat, India
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-semibold max-w-3xl leading-tight"
          >
            Premium Embroidery Fabric Manufacturer & Exporter from India
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-white/80 max-w-xl"
          >
            Supplying high-quality embroidered fabrics to wholesale buyers worldwide.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link to="/contact" className="btn-primary bg-gold hover:bg-gold-dark">Request Quote</Link>
            <Link to="/products" className="btn-outline border-white text-white hover:bg-white hover:text-charcoal">View Collection</Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-beige">
        <div className="container-lux">
          <SectionHeading eyebrow="Why Grisha Couture" title="Built on Trust, Quality & Precision" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-8 shadow-luxury">
                <f.icon className="text-3xl text-gold mb-4" />
                <h3 className="font-display text-xl mb-2">{f.title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section bg-charcoal text-white">
        <div className="container-lux grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl md:text-5xl font-display text-gold mb-2">{s.value}</p>
              <p className="text-white/60 uppercase text-xs tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Products */}
      <section className="section">
        <div className="container-lux">
          <SectionHeading eyebrow="Our Collection" title="Latest Products" subtitle="Explore our newest embroidery and premium fabric collections." />
          {productsLoading ? (
            <Loader label="Loading products..." />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(productsData?.data || []).slice(0, 8).map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
              {(!productsData?.data || productsData.data.length === 0) && (
                <p className="col-span-full text-center text-charcoal/50">Products will appear here once added via the admin dashboard.</p>
              )}
            </div>
          )}
          <div className="text-center mt-10">
            <Link to="/products" className="btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us / About teaser */}
      <section className="section bg-beige">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <img
            src="https://placehold.co/800x600/1a1a1a/fff?text=Manufacturing+Facility"
            alt="Grisha Couture manufacturing facility"
            className="rounded-2xl shadow-luxury w-full h-full object-cover"
          />
          <div>
            <SectionHeading eyebrow="Why Choose Us" title="A Legacy of Craftsmanship & Export Excellence" center={false} />
            <p className="text-charcoal/70 leading-relaxed mb-6">
              With over a decade of experience, Grisha Couture combines traditional embroidery craftsmanship with
              modern manufacturing technology to deliver premium fabrics that meet international quality standards,
              on time, every time.
            </p>
            <Link to="/about" className="btn-primary">Learn More</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container-lux">
          <SectionHeading eyebrow="Testimonials" title="Trusted by Wholesale Buyers Worldwide" />
          {testimonialsLoading ? (
            <Loader label="Loading testimonials..." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(testimonialsData?.data || []).slice(0, 3).map((t) => (
                <TestimonialCard key={t._id} testimonial={t} />
              ))}
              {(!testimonialsData?.data || testimonialsData.data.length === 0) && (
                <p className="col-span-full text-center text-charcoal/50">Testimonials will appear here once added via the admin dashboard.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="section bg-beige">
        <div className="container-lux">
          <SectionHeading eyebrow="Insights" title="Latest From Our Blog" />
          {blogsLoading ? (
            <Loader label="Loading articles..." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {(blogsData?.data || []).map((b) => (
                <BlogCard key={b._id} blog={b} />
              ))}
              {(!blogsData?.data || blogsData.data.length === 0) && (
                <p className="col-span-full text-center text-charcoal/50">Blog posts will appear here once added via the admin dashboard.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-lux max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          {faqs.map((f) => <FaqItem key={f.q} item={f} />)}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-charcoal text-white py-20">
        <div className="container-lux text-center">
          <h2 className="text-3xl md:text-4xl font-display mb-4">Ready to Source Premium Fabrics?</h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8">
            Get in touch with our export team for wholesale pricing, samples, and custom manufacturing inquiries.
          </p>
          <Link to="/contact" className="btn-primary bg-gold hover:bg-gold-dark">Request a Quote</Link>
        </div>
      </section>
    </div>
  );
}
