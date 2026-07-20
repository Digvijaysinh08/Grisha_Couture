import { NavLink, useNavigate } from 'react-router-dom';
import {
  MdDashboard, MdCategory, MdInventory2, MdArticle, MdMail, MdReviews, MdLogout, MdPhotoLibrary,
} from 'react-icons/md';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Dashboard', icon: MdDashboard, end: true },
  { to: '/categories', label: 'Categories', icon: MdCategory },
  { to: '/products', label: 'Products', icon: MdInventory2 },
  { to: '/gallery', label: 'Gallery', icon: MdPhotoLibrary },
  { to: '/blogs', label: 'Blogs', icon: MdArticle },
  { to: '/inquiries', label: 'Inquiries', icon: MdMail },
  { to: '/testimonials', label: 'Testimonials', icon: MdReviews },
];

export default function Sidebar() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-charcoal text-white min-h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-xl font-semibold">Grisha <span className="text-gold">Couture</span></h1>
        <p className="text-xs text-white/40 mt-1">Admin Dashboard</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                isActive ? 'bg-gold text-white' : 'text-white/70 hover:bg-white/5'
              }`
            }
          >
            <l.icon className="text-lg" /> {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <p className="text-sm text-white/60 truncate mb-2">{admin?.name}</p>
        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <MdLogout /> Logout
        </button>
      </div>
    </aside>
  );
}
