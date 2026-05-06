import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
               <div className="w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-xl bg-white text-primary-900">
                EF
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                Embu Food<span className="text-accent-500">.</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Delivering excellence in food manufacturing across Kenya. We are committed to uncompromised quality, safety, and sustainable practices.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center hover:bg-accent-500 hover:text-primary-900 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center hover:bg-accent-500 hover:text-primary-900 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center hover:bg-accent-500 hover:text-primary-900 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center hover:bg-accent-500 hover:text-primary-900 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:text-accent-500 transition-colors">About Us</Link></li>
              <li><Link to="/products" className="hover:text-accent-500 transition-colors">Our Products</Link></li>
              <li><Link to="/services" className="hover:text-accent-500 transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="hover:text-accent-500 transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-accent-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6">Products</h3>
            <ul className="space-y-3">
              <li><Link to="/products" className="hover:text-accent-500 transition-colors">Flour Products</Link></li>
              <li><Link to="/products" className="hover:text-accent-500 transition-colors">Packaged Foods</Link></li>
              <li><Link to="/products" className="hover:text-accent-500 transition-colors">Processed Goods</Link></li>
              <li><Link to="/products" className="hover:text-accent-500 transition-colors">Bulk Supply Items</Link></li>
              <li><Link to="/products" className="hover:text-accent-500 transition-colors">Wholesale Distribution</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
                <span>Industrial Area,<br />Embu, Kenya</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-accent-500 shrink-0" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-accent-500 shrink-0" />
                <span>info@embufood.co.ke</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Embu Food Industries. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
