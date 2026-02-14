import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowRight, Heart } from 'lucide-react';

const navLinks = [
  { name: 'About Us', id: 'about' },
  { name: 'Solutions', id: 'solutions' },
  { name: 'Services', id: 'services' },
  { name: 'Team', id: 'team' },
  { name: 'Contact', id: 'contact' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white pt-16 pb-8 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">

          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" onClick={scrollToTop} className="flex flex-col gap-1 group">
              <span className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition">
                SanRax
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-teal-600 dark:text-teal-500 uppercase">
                Code Solutions
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Empowering businesses with scalable web solutions, modern design, and data-driven marketing strategies.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-teal-600 dark:text-teal-500">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleScroll(link.id)}
                    className="text-gray-600 dark:text-gray-400 hover:text-teal-600 dark:hover:text-white hover:translate-x-1 transition-all inline-flex items-center gap-2 text-sm"
                  >
                    <ArrowRight size={14} className="text-teal-600 dark:text-teal-500" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-teal-600 dark:text-teal-500">Contact Us</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-teal-600 dark:text-teal-500 mt-1" />
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Jagatpura,<br />
                  Jaipur, Rajasthan,<br />
                  India
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={20} className="text-teal-600 dark:text-teal-500" />
                <a
                  href="mailto:sanraxsolutions@gmail.com"
                  className="text-gray-600 dark:text-gray-400 text-sm hover:text-teal-600 dark:hover:text-white transition-colors"
                >
                  sanraxsolutions@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-gray-500 text-xs">
            © {currentYear} SanRax Code Solutions. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;