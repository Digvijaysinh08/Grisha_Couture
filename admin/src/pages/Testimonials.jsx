import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MdAdd, MdDelete } from 'react-icons/md';
import ImageUploader from '../components/ImageUploader';
import ConfirmDialog from '../components/ConfirmDialog';
import { fetchTestimonials, createTestimonial, deleteTestimonial } from '../api/endpoints';

const emptyForm = { name: '', company: '', country: '', message: '', rating: 5, isActive: true };

export default function Testimonials() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-testimonials'], queryFn: fetchTestimonials });
  const [form, setForm] = useState(emptyForm);
  const [photoFile, setPhotoFile] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const createMutation = useMutation({
    mutationFn: createTestimonial,
    onSuccess: () => {
      toast.success('Testimonial added');
      setForm(emptyForm);
      setPhotoFile(null);
      queryClient.invalidateQueries({ queryKey: ['admin-testimonials'] });
    },
    onError: () => toast.error('Failed to add testimonial'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTestimonial,
    onSuccess: () => {
      toast.success('Testimonial deleted');
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ['admin-testimonials'] });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([key, value]) => fd.append(key, value));
    if (photoFile) fd.append('photo', photoFile);
    createMutation.mutate(fd);
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Testimonials</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="card space-y-4 h-fit">
          <h2 className="font-semibold">Add Testimonial</h2>
          <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
          <input placeholder="Company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="input" />
          <input placeholder="Country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="input" />
          <textarea required rows={4} placeholder="Testimonial message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input" />
          <select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="input">
            {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
          </select>
          <ImageUploader
            previews={photoFile ? [{ url: URL.createObjectURL(photoFile) }] : []}
            onFilesSelected={(files) => files[0] && setPhotoFile(files[0])}
          />
          <button type="submit" className="btn-gold w-full"><MdAdd /> Add Testimonial</button>
        </form>

        <div className="lg:col-span-2 card divide-y divide-black/5">
          {isLoading && <p className="text-charcoal/50">Loading...</p>}
          {(data?.data || []).map((t) => (
            <div key={t._id} className="flex items-start justify-between py-4">
              <div>
                <p className="font-medium">{t.name} <span className="text-charcoal/40 font-normal">· {t.company} {t.country}</span></p>
                <p className="text-sm text-charcoal/60 mt-1">{t.message}</p>
              </div>
              <button onClick={() => setDeleteTarget(t._id)} className="text-charcoal/40 hover:text-red-500 flex-shrink-0"><MdDelete /></button>
            </div>
          ))}
          {(!data?.data || data.data.length === 0) && !isLoading && <p className="text-charcoal/40 text-sm py-6">No testimonials yet.</p>}
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Testimonial"
        message="This will permanently delete the testimonial."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget)}
      />
    </div>
  );
}
