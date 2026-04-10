import { useState, useCallback, memo } from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = memo(() => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = useCallback((e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
    setEmail('');
  }, []);

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Book Appointment', href: '#booking' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gradient-to-br from-[#2C3E50] to-[#008080] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Column 1: Clinic Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#4ED4D4] to-[#00B2A9] rounded-xl sm:rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-lg sm:text-xl">BS</span>
              </div>
              <span className="text-lg sm:text-xl font-bold">Bright Smile</span>
            </div>
            <p className="text-sm sm:text-base text-white/80 mb-4 sm:mb-6 leading-relaxed">
              Your trusted partner for exceptional dental care. We combine expertise, technology, and compassion to create beautiful, healthy smiles.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-white/10 p-2 rounded-xl hover:bg-[#00B2A9] transition-colors duration-200"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm sm:text-base text-white/80 hover:text-[#4ED4D4] transition-colors duration-200 flex items-center"
                  >
                    <span className="mr-2">→</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Contact Us</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-[#4ED4D4] flex-shrink-0 mt-1" size={18} />
                <span className="text-sm sm:text-base text-white/80">
                  123 Dental Avenue<br />
                  Medical District<br />
                  City, State 12345
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-[#4ED4D4] flex-shrink-0" size={18} />
                <a href="tel:5551234567" className="text-sm sm:text-base text-white/80 hover:text-[#4ED4D4] transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-[#4ED4D4] flex-shrink-0" size={18} />
                <a href="mailto:info@brightsmile.com" className="text-sm sm:text-base text-white/80 hover:text-[#4ED4D4] transition-colors">
                  info@brightsmile.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Newsletter</h3>
            <p className="text-sm sm:text-base text-blue-100 mb-3 sm:mb-4">
              Subscribe to receive dental tips, special offers, and updates.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/10 border border-white/20 text-sm sm:text-base text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#4ED4D4]"
              />
              <button
                type="submit"
                className="w-full bg-[#00B2A9] text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-semibold hover:bg-[#4ED4D4] transition-colors duration-200 text-sm sm:text-base"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 sm:mt-12 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/70 text-xs sm:text-sm text-center md:text-left">
            © 2024 Bright Smile Dental Clinic. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
            <a href="#" className="text-white/70 hover:text-[#4ED4D4] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/70 hover:text-[#4ED4D4] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/70 hover:text-[#4ED4D4] transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
