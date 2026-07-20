import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md';
import ConfirmDialog from '../components/ConfirmDialog';
import { fetchCategories, createCategory, updateCategory, deleteCategory } from '../api/endpoints';

const emptyForm = { name: '', description: '', isActive: true };

export default function Categories() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-categories'], queryFn: fetchCategories });
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['admin-categories'] });

  const createMutation = useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      toast.success('Category created');
      setForm(emptyForm);
      invalidate();
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to create category'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => updateCategory(id, payload),
    onSuccess: () => {
      toast.success('Category updated');
      setForm(emptyForm);
      setEditingId(null);
      invalidate();
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to update category'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      toast.success('Category deleted');
      setDeleteTarget(null);
      invalidate();
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Failed to delete category');
      setDeleteTarget(null);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) updateMutation.mutate({ id: editingId, payload: form });
    else createMutation.mutate(form);
  };

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setForm({ name: cat.name, description: cat.description || '', isActive: cat.isActive });
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Categories</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="card space-y-4 h-fit">
          <h2 className="font-semibold">{editingId ? 'Edit Category' : 'Add Category'}</h2>
          <div>
            <label className="text-xs uppercase tracking-wide text-charcoal/50 block mb-2">Name</label>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wide text-charcoal/50 block mb-2">Description</label>
            <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
            Active (visible on website)
          </label>
          <div className="flex gap-3">
            <button type="submit" className="btn-gold flex-1">
              <MdAdd /> {editingId ? 'Update' : 'Add'}
            </button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }} className="btn-outline">
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="lg:col-span-2 card">
          {isLoading ? (
            <p className="text-charcoal/50">Loading...</p>
          ) : (
            <div className="divide-y divide-black/5">
              {(data?.data || []).map((cat) => (
                <div key={cat._id} className="flex items-center justify-between py-4">
                  <div>
                    <p className="font-medium">{cat.name}</p>
                    <p className="text-sm text-charcoal/40">{cat.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-3 py-1 rounded-full ${cat.isActive ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                      {cat.isActive ? 'Active' : 'Hidden'}
                    </span>
                    <button onClick={() => handleEdit(cat)} className="text-charcoal/50 hover:text-gold"><MdEdit /></button>
                    <button onClick={() => setDeleteTarget(cat._id)} className="text-charcoal/50 hover:text-red-500"><MdDelete /></button>
                  </div>
                </div>
              ))}
              {(!data?.data || data.data.length === 0) && <p className="text-charcoal/40 text-sm py-6">No categories yet.</p>}
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Category"
        message="This will permanently delete the category. Products using it must be reassigned first."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget)}
      />
    </div>
  );
}
