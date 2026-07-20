import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md';
import ConfirmDialog from '../components/ConfirmDialog';
import { fetchBlogs, deleteBlog } from '../api/endpoints';

export default function Blogs() {
  const queryClient = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { data, isLoading } = useQuery({ queryKey: ['admin-blogs'], queryFn: () => fetchBlogs({ limit: 50 }) });

  const deleteMutation = useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      toast.success('Blog post deleted');
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ['admin-blogs'] });
    },
    onError: () => toast.error('Failed to delete blog post'),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Blog Posts</h1>
        <Link to="/blogs/new" className="btn-gold"><MdAdd /> Add Post</Link>
      </div>

      <div className="card divide-y divide-black/5">
        {isLoading && <p className="text-charcoal/50">Loading...</p>}
        {(data?.data || []).map((b) => (
          <div key={b._id} className="flex items-center justify-between py-4">
            <div>
              <p className="font-medium">{b.title}</p>
              <p className="text-sm text-charcoal/40">{b.category}</p>
            </div>
            <div className="flex gap-3">
              <Link to={`/blogs/${b._id}/edit`} className="text-charcoal/50 hover:text-gold"><MdEdit /></Link>
              <button onClick={() => setDeleteTarget(b._id)} className="text-charcoal/50 hover:text-red-500"><MdDelete /></button>
            </div>
          </div>
        ))}
        {(!data?.data || data.data.length === 0) && !isLoading && <p className="text-charcoal/40 text-sm py-6">No blog posts yet.</p>}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Blog Post"
        message="This will permanently delete the blog post."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget)}
      />
    </div>
  );
}
