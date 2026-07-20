import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/manufacturing', label: 'Manufacturing' },
  { to: '/export', label: 'Export' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <nav className="container-lux flex items-center justify-between h-20">
        <Link to="/" className="text-2xl font-display font-semibold tracking-wide">
          Grisha <span className="text-gold">Couture</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-wide">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `hover:text-gold transition-colors ${isActive ? 'text-gold' : 'text-charcoal'}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="hidden lg:inline-flex btn-primary">
          Request Quote
        </Link>

        <button className="lg:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t border-black/5">
          <ul className="flex flex-col gap-1 p-4">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm uppercase tracking-wide border-b border-black/5"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
