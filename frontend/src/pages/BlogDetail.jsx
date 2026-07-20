import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import SEO from '../components/SEO';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import BlogCard from '../components/BlogCard';
import { fetchBlogBySlug } from '../api/endpoints';

export default function BlogDetail() {
  const { slug } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['blog', slug],
    queryFn: () => fetchBlogBySlug(slug),
  });

  if (isLoading) return <Loader label="Loading article..." />;
  if (isError || !data?.data) return <ErrorMessage message="Article not found." />;

  const blog = data.data;
  const related = data.related || [];

  return (
    <article className="section">
      <SEO title={blog.seo?.metaTitle || blog.title} description={blog.seo?.metaDescription || blog.excerpt} />

      <div className="container-lux max-w-3xl">
        <p className="text-xs uppercase tracking-wide text-gold-dark mb-3">{blog.category}</p>
        <h1 className="text-3xl md:text-4xl font-display font-semibold mb-4">{blog.title}</h1>
        <p className="text-sm text-charcoal/50 mb-8">
          By {blog.author} · {new Date(blog.createdAt).toLocaleDateString()}
        </p>
        {blog.coverImage?.url && (
          <img src={blog.coverImage.url} alt={blog.title} className="rounded-2xl shadow-luxury mb-10 w-full aspect-video object-cover" />
        )}
        <div className="prose max-w-none text-charcoal/80 leading-relaxed whitespace-pre-line">{blog.content}</div>
      </div>

      {related.length > 0 && (
        <div className="container-lux max-w-3xl mt-16">
          <h2 className="text-2xl font-display mb-8">More Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((b) => <BlogCard key={b._id} blog={b} />)}
          </div>
        </div>
      )}
    </article>
  );
}
