import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MdAdd, MdEdit, MdDelete } from 'react-icons/md';
import ConfirmDialog from '../components/ConfirmDialog';
import { fetchProducts, deleteProduct } from '../api/endpoints';

export default function Products() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-products', page],
    queryFn: () => fetchProducts({ page, limit: 15 }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      toast.success('Product deleted');
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
    },
    onError: () => toast.error('Failed to delete product'),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Link to="/products/new" className="btn-gold"><MdAdd /> Add Product</Link>
      </div>

      <div className="card overflow-x-auto">
        {isLoading ? (
          <p className="text-charcoal/50">Loading...</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-charcoal/40 uppercase text-xs border-b border-black/5">
                <th className="py-3 pr-4">Image</th>
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">Price</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {(data?.data || []).map((p) => (
                <tr key={p._id}>
                  <td className="py-3 pr-4">
                    <img
                      src={p.images?.[0]?.url || 'https://placehold.co/80x80/1a1a1a/fff?text=GC'}
                      alt=""
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </td>
                  <td className="py-3 pr-4 font-medium">{p.name}</td>
                  <td className="py-3 pr-4 text-charcoal/60">{p.category?.name}</td>
                  <td className="py-3 pr-4 text-charcoal/60">${p.price}</td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs px-3 py-1 rounded-full ${p.isActive ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                      {p.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex gap-3">
                      <Link to={`/products/${p._id}/edit`} className="text-charcoal/50 hover:text-gold"><MdEdit /></Link>
                      <button onClick={() => setDeleteTarget(p._id)} className="text-charcoal/50 hover:text-red-500"><MdDelete /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {(!data?.data || data.data.length === 0) && !isLoading && (
          <p className="text-charcoal/40 text-sm py-6">No products yet. Add your first product.</p>
        )}
      </div>

      {data?.pages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: data.pages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-9 h-9 rounded-lg text-sm ${page === i + 1 ? 'bg-charcoal text-white' : 'bg-white border border-black/10'}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Product"
        message="This will permanently delete the product and its images."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget)}
      />
    </div>
  );
}
