import { useQuery } from '@tanstack/react-query';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import Loader from '../components/Loader';
import { fetchGalleryImages } from '../api/endpoints';

const categories = ['Product Photography', 'Factory', 'Warehouse', 'Events & Trade Shows'];

export default function Gallery() {
  const { data, isLoading } = useQuery({
    queryKey: ['gallery-all'],
    queryFn: () => fetchGalleryImages(),
  });

  const images = data?.data || [];

  return (
    <div>
      <SEO title="Gallery" description="Browse photos and videos of Grisha Couture's fabric collections, factory, warehouse, and trade show events." />

      <section className="bg-charcoal text-white py-24">
        <div className="container-lux text-center">
          <p className="text-gold uppercase tracking-widest text-sm mb-3">Gallery</p>
          <h1 className="text-4xl md:text-5xl font-display font-semibold">Photos & Videos</h1>
        </div>
      </section>

      {isLoading && <Loader label="Loading gallery..." />}

      {!isLoading &&
        categories.map((cat) => {
          const catImages = images.filter((img) => img.category === cat);
          if (catImages.length === 0) return null;
          return (
            <section key={cat} className="section">
              <div className="container-lux">
                <SectionHeading title={cat} center={false} />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {catImages.map((img) => (
                    <img
                      key={img._id}
                      src={img.image.url}
                      alt={img.title || cat}
                      loading="lazy"
                      className="rounded-2xl shadow-luxury object-cover w-full h-64"
                    />
                  ))}
                </div>
              </div>
            </section>
          );
        })}

      {!isLoading && images.length === 0 && (
        <div className="container-lux py-24 text-center text-charcoal/50">
          Gallery photos will appear here once added via the admin dashboard.
        </div>
      )}
    </div>
  );
}
