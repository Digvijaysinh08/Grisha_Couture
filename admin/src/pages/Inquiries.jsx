import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MdDelete } from 'react-icons/md';
import ConfirmDialog from '../components/ConfirmDialog';
import { fetchInquiries, updateInquiryStatus, deleteInquiry } from '../api/endpoints';

const statusStyles = {
  new: 'bg-red-50 text-red-600',
  'in-progress': 'bg-amber-50 text-amber-600',
  resolved: 'bg-green-50 text-green-600',
};

export default function Inquiries() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-inquiries', statusFilter],
    queryFn: () => fetchInquiries({ status: statusFilter || undefined, limit: 50 }),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => updateInquiryStatus(id, status),
    onSuccess: () => {
      toast.success('Status updated');
      queryClient.invalidateQueries({ queryKey: ['admin-inquiries'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteInquiry,
    onSuccess: () => {
      toast.success('Inquiry deleted');
      setDeleteTarget(null);
      queryClient.invalidateQueries({ queryKey: ['admin-inquiries'] });
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">Inquiries</h1>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input w-48">
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      <div className="space-y-4">
        {isLoading && <p className="text-charcoal/50">Loading...</p>}
        {(data?.data || []).map((inq) => (
          <div key={inq._id} className="card">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-medium">{inq.name} <span className="text-charcoal/40 font-normal">· {inq.email}</span></p>
                <p className="text-xs text-charcoal/40 mt-1">
                  {inq.type} · {inq.company || 'No company'} · {inq.country || 'Unknown'} · {new Date(inq.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={inq.status}
                  onChange={(e) => statusMutation.mutate({ id: inq._id, status: e.target.value })}
                  className={`text-xs px-3 py-1.5 rounded-full border-0 ${statusStyles[inq.status]}`}
                >
                  <option value="new">New</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
                <button onClick={() => setDeleteTarget(inq._id)} className="text-charcoal/40 hover:text-red-500"><MdDelete /></button>
              </div>
            </div>
            <p className="text-sm text-charcoal/70">{inq.message}</p>
            {inq.quantity && <p className="text-xs text-charcoal/40 mt-2">Quantity: {inq.quantity}</p>}
          </div>
        ))}
        {(!data?.data || data.data.length === 0) && !isLoading && <p className="text-charcoal/40 text-sm">No inquiries found.</p>}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Inquiry"
        message="This will permanently delete the inquiry record."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteMutation.mutate(deleteTarget)}
      />
    </div>
  );
}
