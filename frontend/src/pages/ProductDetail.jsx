import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { FaWhatsapp } from 'react-icons/fa';
import SEO from '../components/SEO';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import ProductCard from '../components/ProductCard';
import { fetchProductBySlug } from '../api/endpoints';

export default function ProductDetail() {
  const { slug } = useParams();
  const [activeImage, setActiveImage] = useState(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => fetchProductBySlug(slug),
  });

  if (isLoading) return <Loader label="Loading product..." />;
  if (isError || !data?.data) return <ErrorMessage message="Product not found." />;

  const product = data.data;
  const related = data.related || [];
  const images = product.images?.length ? product.images : [{ url: 'https://placehold.co/800x1000/1a1a1a/fff?text=Grisha+Couture' }];
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919274708844';
  const whatsappMessage = encodeURIComponent(`Hi, I'm interested in "${product.name}" from Grisha Couture. Could you share more details and pricing?`);

  return (
    <div className="section">
      <SEO title={product.seo?.metaTitle || product.name} description={product.seo?.metaDescription || product.shortDescription} />

      <div className="container-lux grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-beige mb-4 shadow-luxury">
            <img src={images[activeImage]?.url} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={img.publicId || i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 ${activeImage === i ? 'border-gold' : 'border-transparent'}`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
          {product.video?.url && (
            <video controls className="w-full mt-4 rounded-2xl">
              <source src={product.video.url} type="video/mp4" />
            </video>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-xs uppercase tracking-wide text-gold-dark mb-2">{product.category?.name}</p>
          <h1 className="text-3xl md:text-4xl font-display font-semibold mb-4">{product.name}</h1>
          {product.price > 0 && (
            <p className="text-xl text-charcoal mb-6">${product.price} <span className="text-sm text-charcoal/50">{product.priceUnit}</span></p>
          )}
          <p className="text-charcoal/70 leading-relaxed mb-8">{product.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
            {product.fabricWidth && <Spec label="Fabric Width" value={product.fabricWidth} />}
            {product.weight && <Spec label="Weight" value={product.weight} />}
            {product.material && <Spec label="Material" value={product.material} />}
            {product.embroideryType && <Spec label="Embroidery Type" value={product.embroideryType} />}
            {product.moq && <Spec label="MOQ" value={product.moq} />}
            {product.availability && <Spec label="Availability" value={product.availability} />}
          </div>

          {product.colors?.length > 0 && (
            <div className="mb-8">
              <p className="text-xs uppercase tracking-wide text-charcoal/50 mb-2">Available Colors</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <span key={c} className="px-4 py-1.5 rounded-full border border-black/10 text-sm">{c}</span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-4">
            <Link to="/contact" state={{ product: product.name }} className="btn-primary">Request Inquiry</Link>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="btn-outline border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white"
            >
              <FaWhatsapp /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="container-lux mt-20">
          <h2 className="text-2xl font-display mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function Spec({ label, value }) {
  return (
    <div>
      <p className="text-charcoal/40 text-xs uppercase tracking-wide">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
