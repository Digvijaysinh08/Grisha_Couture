import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MdAdd, MdDelete, MdVisibility, MdVisibilityOff } from 'react-icons/md';
import ImageUploader from '../components/ImageUploader';
import ConfirmDialog from '../components/ConfirmDialog';
import { fetchGalleryImages, createGalleryImage, updateGalleryImage, deleteGalleryImage } from '../api/endpoints';

const categories = [
  'Product Photography',
  'Factory',
  'Warehouse',
  'Events & Trade Shows',
  'Factory Gallery',
  'Our Story',
  'Manufacturing Facility',
];

export default function Gallery() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-gallery'], queryFn: () => fetchGalleryImages() });

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [file, setFile] = useState(null);
  const [activeTab, setActiveTab] = useState('All');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['admin-gallery'] });

  const createMutation = useMutation({
    mutationFn: createGalleryImage,
    onSuccess: () => {
      toast.success('Image uploaded');
      setTitle('');
      setFile(null);
      invalidate();
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Upload failed — check Cloudinary credentials'),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, isActive }) => {
      const fd = new FormData();
      fd.append('isActive', isActive);
      return updateGalleryImage(id, fd);
    },
    onSuccess: invalidate,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteGalleryImage,
    onSuccess: () => {
      toast.success('Image deleted');
      setDeleteTarget(null);
      invalidate();
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return toast.error('Please choose an image file first');
    const fd = new FormData();
    fd.append('title', title);
    fd.append('category', category);
    fd.append('image', file);
    createMutation.mutate(fd);
  };

  const images = data?.data || [];
  const filtered = activeTab === 'All' ? images : images.filter((img) => img.category === activeTab);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Gallery Manager</h1>
      <p className="text-sm text-charcoal/50 -mt-6 mb-8">
        Manage all photos shown on the public Gallery page, About Us story photo, and Manufacturing Facility page —
        Product Photography, Factory, Warehouse, Events &amp; Trade Shows, Factory Gallery, Our Story, and
        Manufacturing Facility.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="card space-y-4 h-fit">
          <h2 className="font-semibold">Upload New Image</h2>
          <div>
            <label className="text-xs uppercase tracking-wide text-charcoal/50 block mb-2">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs uppercase tracking-wide text-charcoal/50 block mb-2">Title (optional)</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="input" placeholder="e.g. Embroidery unit floor" />
          </div>
          <ImageUploader
            previews={file ? [{ url: URL.createObjectURL(file) }] : []}
            onFilesSelected={(files) => files[0] && setFile(files[0])}
          />
          <button type="submit" disabled={createMutation.isPending} className="btn-gold w-full disabled:opacity-50">
            <MdAdd /> {createMutation.isPending ? 'Uploading...' : 'Upload Image'}
          </button>
        </form>

        <div className="lg:col-span-2">
          <div className="flex flex-wrap gap-2 mb-4">
            {['All', ...categories].map((c) => (
              <button
                key={c}
                onClick={() => setActiveTab(c)}
                className={`px-4 py-1.5 rounded-full text-xs border ${activeTab === c ? 'bg-charcoal text-white border-charcoal' : 'border-black/10 text-charcoal/60'}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="card">
            {isLoading && <p className="text-charcoal/50">Loading...</p>}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filtered.map((img) => (
                <div key={img._id} className="relative rounded-xl overflow-hidden group border border-black/5">
                  <img src={img.image.url} alt={img.title} className="w-full h-32 object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                    <p className="text-white text-xs truncate">{img.category}</p>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => toggleMutation.mutate({ id: img._id, isActive: !img.isActive })}
                        className="bg-white/90 rounded-full w-7 h-7 flex items-center justify-center text-charcoal"
                        title={img.isActive ? 'Hide from site' : 'Show on site'}
                      >
                        {img.isActive ? <MdVisibility /> : <MdVisibilityOff />}
                      </button>
                      <button
                        onClick={() => setDeleteTarget(img._id)}
                        className="bg-white/90 rounded-full w-7 h-7 flex items-center justify-center text-red-500"
                      >
                        <MdDelete />
                      </button>
                    </div>
                  </div>
                  {!img.isActive && (
                    <span className="absolute top-1 left-1 bg-gray-800/80 text-white text-[10px] px-2 py-0.5 rounded-full">Hidden</span>
                  )}
                </div>
              ))}
            </div>
            {filtered.length === 0 && !isLoading && (
              <p className="text-charcoal/40 text-sm py-6 text-center">No images in this category yet.</p>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Image"
        message="This will permanently delete the image from Cloudinary and the site."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget)}
      />
    </div>
  );
}
