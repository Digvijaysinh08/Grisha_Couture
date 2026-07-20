import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { fetchProducts, fetchCategories } from '../api/endpoints';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = Number(searchParams.get('page') || 1);

  const { data: categoriesData } = useQuery({ queryKey: ['categories'], queryFn: fetchCategories });

  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', { category, sort, page, search: searchParams.get('search') }],
    queryFn: () =>
      fetchProducts({
        category: category || undefined,
        sort,
        page,
        search: searchParams.get('search') || undefined,
        limit: 12,
      }),
  });

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set('page', '1');
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam('search', search);
  };

  return (
    <div>
      <SEO title="Fabric Products" description="Browse Grisha Couture's premium embroidery, velvet, silk, georgette, and designer fabric collections." />

      <section className="bg-charcoal text-white py-20">
        <div className="container-lux text-center">
          <p className="text-gold uppercase tracking-widest text-sm mb-3">Our Collection</p>
          <h1 className="text-4xl md:text-5xl font-display font-semibold">Fabric Products</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Filters */}
          <aside className="lg:col-span-1 space-y-8">
            <form onSubmit={handleSearchSubmit}>
              <label className="text-xs uppercase tracking-wide text-charcoal/50 block mb-2">Search</label>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search fabrics..."
                className="w-full border border-black/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold"
              />
            </form>

            <div>
              <p className="text-xs uppercase tracking-wide text-charcoal/50 mb-3">Category</p>
              <div className="space-y-2">
                <button
                  onClick={() => updateParam('category', '')}
                  className={`block w-full text-left text-sm py-1 ${!category ? 'text-gold font-medium' : 'text-charcoal/70'}`}
                >
                  All Categories
                </button>
                {(categoriesData?.data || []).map((c) => (
                  <button
                    key={c._id}
                    onClick={() => updateParam('category', c._id)}
                    className={`block w-full text-left text-sm py-1 ${category === c._id ? 'text-gold font-medium' : 'text-charcoal/70'}`}
                  >
                    {c.name}
                  </button>
                ))}
                {(!categoriesData?.data || categoriesData.data.length === 0) && (
                  <p className="text-sm text-charcoal/40">Categories will appear here once added.</p>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-charcoal/50 mb-3">Sort By</p>
              <select
                value={sort}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="w-full border border-black/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="best-seller">Best Sellers</option>
              </select>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {isLoading && <Loader label="Loading products..." />}
            {isError && <ErrorMessage message="Could not load products. Please check the backend connection." />}
            {!isLoading && !isError && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {(data?.data || []).map((p) => <ProductCard key={p._id} product={p} />)}
                </div>
                {(!data?.data || data.data.length === 0) && (
                  <p className="text-center text-charcoal/50 py-16">No products found. Try adjusting filters, or add products via the admin dashboard.</p>
                )}
                {data?.pages > 1 && (
                  <div className="flex justify-center gap-2 mt-10">
                    {Array.from({ length: data.pages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => updateParam('page', String(i + 1))}
                        className={`w-10 h-10 rounded-full border ${page === i + 1 ? 'bg-charcoal text-white border-charcoal' : 'border-black/10 text-charcoal/70'}`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
