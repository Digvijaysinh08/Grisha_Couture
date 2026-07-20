import { Link } from 'react-router-dom';

export default function BlogCard({ blog }) {
  const image = blog.coverImage?.url || 'https://placehold.co/600x400/1a1a1a/fff?text=Grisha+Couture';

  return (
    <Link to={`/blog/${blog.slug}`} className="group block bg-white rounded-2xl overflow-hidden shadow-luxury">
      <div className="aspect-video overflow-hidden">
        <img src={image} alt={blog.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-wide text-gold-dark mb-2">{blog.category}</p>
        <h3 className="font-display text-lg leading-snug mb-2">{blog.title}</h3>
        <p className="text-sm text-charcoal/60 line-clamp-2">{blog.excerpt}</p>
      </div>
    </Link>
  );
}
