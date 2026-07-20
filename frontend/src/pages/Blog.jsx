import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import SEO from '../components/SEO';
import BlogCard from '../components/BlogCard';
import Loader from '../components/Loader';
import { fetchBlogs } from '../api/endpoints';

const categories = ['Fabric Knowledge', 'Fashion Trends', 'Embroidery', 'Export Tips', 'Wholesale Buying Guide'];

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';

  const { data, isLoading } = useQuery({
    queryKey: ['blogs', { category }],
    queryFn: () => fetchBlogs({ category: category || undefined, limit: 9 }),
  });

  const updateCategory = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat) next.set('category', cat);
    else next.delete('category');
    setSearchParams(next);
  };

  return (
    <div>
      <SEO title="Blog" description="Fabric knowledge, fashion trends, embroidery insights, and export tips from Grisha Couture." />

      <section className="bg-charcoal text-white py-20">
        <div className="container-lux text-center">
          <p className="text-gold uppercase tracking-widest text-sm mb-3">Insights</p>
          <h1 className="text-4xl md:text-5xl font-display font-semibold">Our Blog</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-lux">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button
              onClick={() => updateCategory('')}
              className={`px-5 py-2 rounded-full border text-sm ${!category ? 'bg-charcoal text-white border-charcoal' : 'border-black/10'}`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => updateCategory(c)}
                className={`px-5 py-2 rounded-full border text-sm ${category === c ? 'bg-charcoal text-white border-charcoal' : 'border-black/10'}`}
              >
                {c}
              </button>
            ))}
          </div>

          {isLoading ? (
            <Loader label="Loading articles..." />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {(data?.data || []).map((b) => <BlogCard key={b._id} blog={b} />)}
              {(!data?.data || data.data.length === 0) && (
                <p className="col-span-full text-center text-charcoal/50 py-16">No articles yet. Check back soon.</p>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
