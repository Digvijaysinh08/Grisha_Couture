import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import ImageUploader from '../components/ImageUploader';
import {
  fetchCategories, fetchProductById, createProduct, updateProduct, deleteProductImage,
} from '../api/endpoints';

const emptyForm = {
  name: '', category: '', description: '', shortDescription: '',
  fabricWidth: '', weight: '', material: '', embroideryType: '',
  colors: '', moq: '', price: '', priceUnit: 'per meter',
  availability: 'in-stock', isFeatured: false, isBestSeller: false, isActive: true, tags: '',
};

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const { data: categoriesData } = useQuery({ queryKey: ['admin-categories'], queryFn: fetchCategories });
  const [form, setForm] = useState(emptyForm);
  const [existingImages, setExistingImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    fetchProductById(id).then((res) => {
      const p = res.data;
      setForm({
        name: p.name, category: p.category?._id || '', description: p.description,
        shortDescription: p.shortDescription || '', fabricWidth: p.fabricWidth || '',
        weight: p.weight || '', material: p.material || '', embroideryType: p.embroideryType || '',
        colors: (p.colors || []).join(', '), moq: p.moq || '', price: p.price || '',
        priceUnit: p.priceUnit || 'per meter', availability: p.availability || 'in-stock',
        isFeatured: p.isFeatured, isBestSeller: p.isBestSeller, isActive: p.isActive,
        tags: (p.tags || []).join(', '),
      });
      setExistingImages(p.images || []);
    }).catch(() => toast.error('Failed to load product'));
  }, [id, isEdit]);

  const handleRemoveImage = async (publicId) => {
    if (!isEdit) return;
    try {
      const res = await deleteProductImage(id, publicId);
      setExistingImages(res.data.images);
      toast.success('Image removed');
    } catch {
      toast.error('Failed to remove image');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => fd.append(key, value));
      newFiles.forEach((file) => fd.append('images', file));

      if (isEdit) {
        await updateProduct(id, fd);
        toast.success('Product updated');
      } else {
        await createProduct(fd);
        toast.success('Product created');
      }
      navigate('/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">{isEdit ? 'Edit Product' : 'Add Product'}</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card space-y-4">
            <h2 className="font-semibold">Basic Information</h2>
            <Field label="Product Name">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
            </Field>
            <Field label="Category">
              <select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input">
                <option value="">Select category</option>
                {(categoriesData?.data || []).map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Short Description">
              <input value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} className="input" />
            </Field>
            <Field label="Full Description">
              <textarea required rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input" />
            </Field>
          </div>

          <div className="card space-y-4">
            <h2 className="font-semibold">Specifications</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Fabric Width"><input value={form.fabricWidth} onChange={(e) => setForm({ ...form, fabricWidth: e.target.value })} className="input" /></Field>
              <Field label="Weight"><input value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} className="input" /></Field>
              <Field label="Material"><input value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} className="input" /></Field>
              <Field label="Embroidery Type"><input value={form.embroideryType} onChange={(e) => setForm({ ...form, embroideryType: e.target.value })} className="input" /></Field>
              <Field label="MOQ"><input value={form.moq} onChange={(e) => setForm({ ...form, moq: e.target.value })} className="input" /></Field>
              <Field label="Colors (comma separated)"><input value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} className="input" /></Field>
            </div>
          </div>

          <div className="card space-y-4">
            <h2 className="font-semibold">Images</h2>
            <ImageUploader
              multiple
              previews={[...existingImages, ...newFiles.map((f) => ({ url: URL.createObjectURL(f) }))]}
              onFilesSelected={(files) => setNewFiles((prev) => [...prev, ...files])}
              onRemoveExisting={handleRemoveImage}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card space-y-4">
            <h2 className="font-semibold">Pricing & Availability</h2>
            <Field label="Price (USD)"><input type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input" /></Field>
            <Field label="Price Unit"><input value={form.priceUnit} onChange={(e) => setForm({ ...form, priceUnit: e.target.value })} className="input" /></Field>
            <Field label="Availability">
              <select value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} className="input">
                <option value="in-stock">In Stock</option>
                <option value="made-to-order">Made to Order</option>
                <option value="out-of-stock">Out of Stock</option>
              </select>
            </Field>
            <Field label="Tags (comma separated)"><input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="input" /></Field>
          </div>

          <div className="card space-y-3">
            <h2 className="font-semibold mb-2">Visibility</h2>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Active
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} /> Featured on homepage
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isBestSeller} onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })} /> Best seller
            </label>
          </div>

          <button type="submit" disabled={saving} className="btn-gold w-full disabled:opacity-50">
            {saving ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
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
