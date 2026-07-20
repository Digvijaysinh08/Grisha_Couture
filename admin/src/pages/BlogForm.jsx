import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import ImageUploader from '../components/ImageUploader';
import { fetchBlogById, createBlog, updateBlog } from '../api/endpoints';

const categories = ['Fabric Knowledge', 'Fashion Trends', 'Embroidery', 'Export Tips', 'Wholesale Buying Guide'];

const emptyForm = {
  title: '', category: 'Fabric Knowledge', excerpt: '', content: '', author: 'Grisha Couture Team', tags: '', isPublished: true,
};

export default function BlogForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [coverPreview, setCoverPreview] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    fetchBlogById(id).then((res) => {
      const b = res.data;
      setForm({
        title: b.title, category: b.category, excerpt: b.excerpt || '', content: b.content,
        author: b.author, tags: (b.tags || []).join(', '), isPublished: b.isPublished,
      });
      if (b.coverImage?.url) setCoverPreview(b.coverImage.url);
    }).catch(() => toast.error('Failed to load blog post'));
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => fd.append(key, value));
      if (coverFile) fd.append('coverImage', coverFile);

      if (isEdit) {
        await updateBlog(id, fd);
        toast.success('Blog post updated');
      } else {
        await createBlog(fd);
        toast.success('Blog post created');
      }
      navigate('/blogs');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save blog post');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">{isEdit ? 'Edit Blog Post' : 'Add Blog Post'}</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card space-y-4">
            <Field label="Title">
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input" />
            </Field>
            <Field label="Excerpt">
              <textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="input" />
            </Field>
            <Field label="Content">
              <textarea required rows={14} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="input" />
            </Field>
          </div>

          <div className="card space-y-4">
            <h2 className="font-semibold">Cover Image</h2>
            <ImageUploader
              previews={coverPreview ? [{ url: coverPreview }] : []}
              onFilesSelected={(files) => {
                if (files[0]) {
                  setCoverFile(files[0]);
                  setCoverPreview(URL.createObjectURL(files[0]));
                }
              }}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card space-y-4">
            <Field label="Category">
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input">
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Author">
              <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="input" />
            </Field>
            <Field label="Tags (comma separated)">
              <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="input" />
            </Field>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} /> Published
            </label>
          </div>

          <button type="submit" disabled={saving} className="btn-gold w-full disabled:opacity-50">
            {saving ? 'Saving...' : isEdit ? 'Update Post' : 'Create Post'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wide text-charcoal/50 block mb-2">{label}</label>
      {children}
    </div>
  );
}
