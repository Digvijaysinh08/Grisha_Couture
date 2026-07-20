import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const image = product.images?.[0]?.url || 'https://placehold.co/600x750/1a1a1a/fff?text=Grisha+Couture';

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-luxury hover:-translate-y-1 transition-transform duration-300"
    >
      <div className="aspect-[4/5] overflow-hidden bg-beige">
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-wide text-gold-dark mb-1">{product.category?.name}</p>
        <h3 className="font-display text-lg">{product.name}</h3>
        {product.price > 0 && (
          <p className="text-sm text-charcoal/60 mt-1">
            From ${product.price} {product.priceUnit}
          </p>
        )}
      </div>
    </Link>
  );
}
