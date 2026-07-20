import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container-lux py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-2xl font-display mb-4">Grisha <span className="text-gold">Couture</span></h3>
          <p className="text-white/60 text-sm leading-relaxed">
            Certified embroidery fabric manufacturer & exporter based in Surat, Gujarat, India, supplying wholesale
            buyers worldwide.
          </p>
        </div>

        <div>
          <h4 className="uppercase text-sm tracking-wide text-gold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/manufacturing" className="hover:text-white">Manufacturing</Link></li>
            <li><Link to="/export" className="hover:text-white">Export</Link></li>
            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="uppercase text-sm tracking-wide text-gold mb-4">Products</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/products" className="hover:text-white">Embroidery Fabric</Link></li>
            <li><Link to="/products" className="hover:text-white">Velvet Fabric</Link></li>
            <li><Link to="/products" className="hover:text-white">Silk Fabric</Link></li>
            <li><Link to="/products" className="hover:text-white">Designer Fabric</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="uppercase text-sm tracking-wide text-gold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li>Surat, Gujarat, India</li>
            <li>+91 92747 08844</li>
            <li>info@grishacouture.com</li>
          </ul>
          <div className="flex gap-4 mt-4 text-lg">
            <a href="https://www.facebook.com/GRISHACOUTURE" target='_blank' className="hover:text-gold" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://www.instagram.com/grisha_couture/" target='_blank' className="hover:text-gold" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" className="hover:text-gold" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="https://wa.me/919274708844" target="_blank" rel="noreferrer" className="hover:text-gold" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-white/40 text-xs">
        © {new Date().getFullYear()} Grisha Couture. All rights reserved.
      </div>
    </footer>
  );
}
