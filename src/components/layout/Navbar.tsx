import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Products', path: '/products' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-primary-900/95 backdrop-blur-sm py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-xl ${scrolled ? 'bg-primary-900 text-white' : 'bg-white text-primary-900'}`}>
              EF
            </div>
            <span className={`font-heading font-bold text-xl tracking-tight ${scrolled ? 'text-primary-900' : 'text-white'}`}>
              Embu Food<span className="text-accent-500">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-accent-500 ${
                  location.pathname === link.path
                    ? 'text-accent-500'
                    : scrolled ? 'text-gray-600' : 'text-gray-200'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="/contact"
              className={`hidden lg:flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-colors ${
                scrolled
                  ? 'bg-primary-900 text-white hover:bg-primary-800'
                  : 'bg-accent-500 text-primary-900 hover:bg-accent-400'
              }`}
            >
              <Phone className="w-4 h-4" />
              Get a Quote
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-md ${scrolled ? 'text-primary-900' : 'text-white'}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
          >
            <nav className="flex flex-col py-4 px-4 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-3 rounded-lg font-medium ${
                    location.pathname === link.path
                      ? 'bg-primary-50 text-primary-900'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="/contact"
                className="mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-primary-900 text-white rounded-lg font-medium"
              >
                <Phone className="w-4 h-4" />
                Contact Us
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
