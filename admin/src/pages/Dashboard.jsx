import { useQuery } from '@tanstack/react-query';
import { MdInventory2, MdCategory, MdArticle, MdReviews, MdMailOutline, MdPhotoLibrary } from 'react-icons/md';
import StatCard from '../components/StatCard';
import { getDashboardStats } from '../api/endpoints';

export default function Dashboard() {
  const { data, isLoading } = useQuery({ queryKey: ['dashboard-stats'], queryFn: getDashboardStats });
  const stats = data?.data;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-8">Dashboard</h1>

      {isLoading ? (
        <p className="text-charcoal/50">Loading stats...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-10">
            <StatCard icon={MdInventory2} label="Products" value={stats?.productCount ?? 0} />
            <StatCard icon={MdCategory} label="Categories" value={stats?.categoryCount ?? 0} />
            <StatCard icon={MdPhotoLibrary} label="Gallery Images" value={stats?.galleryCount ?? 0} />
            <StatCard icon={MdArticle} label="Blog Posts" value={stats?.blogCount ?? 0} />
            <StatCard icon={MdReviews} label="Testimonials" value={stats?.testimonialCount ?? 0} />
            <StatCard icon={MdMailOutline} label="New Inquiries" value={stats?.newInquiries ?? 0} accent="text-red-500" />
          </div>

          <div className="card">
            <h2 className="font-semibold mb-4">Recent Inquiries</h2>
            <div className="space-y-3">
              {(stats?.recentInquiries || []).map((inq) => (
                <div key={inq._id} className="flex items-center justify-between border-b border-black/5 pb-3">
                  <div>
                    <p className="font-medium">{inq.name}</p>
                    <p className="text-sm text-charcoal/50">{inq.email} · {inq.type}</p>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    inq.status === 'new' ? 'bg-red-50 text-red-600' : inq.status === 'in-progress' ? 'bg-amber-50 text-amber-600' : 'bg-green-50 text-green-600'
                  }`}>
                    {inq.status}
                  </span>
                </div>
              ))}
              {(!stats?.recentInquiries || stats.recentInquiries.length === 0) && (
                <p className="text-charcoal/40 text-sm">No inquiries yet.</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
