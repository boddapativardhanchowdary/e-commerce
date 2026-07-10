import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiMail, FiArrowRight } from 'react-icons/fi';
import { FaTwitter, FaInstagram, FaFacebook, FaYoutube, FaLinkedin } from 'react-icons/fa';
import { useState } from 'react';
import toast from 'react-hot-toast';

const FOOTER_LINKS = {
  'Quick Links': [
    { label: 'Home', href: '/buyer/home' },
    { label: 'All Products', href: '/buyer/products' },
    { label: 'Categories', href: '/buyer/categories' },
    { label: 'Special Offers', href: '/buyer/products?sort=discount' },
    { label: 'New Arrivals', href: '/buyer/products?filter=new' },
  ],
  'Buyer': [
    { label: 'My Orders', href: '/buyer/orders' },
    { label: 'Wishlist', href: '/buyer/wishlist' },
    { label: 'Shopping Cart', href: '/buyer/cart' },
    { label: 'My Profile', href: '/buyer/profile' },
    { label: 'Track Order', href: '/buyer/orders' },
  ],
  'Seller': [
    { label: 'Start Selling', href: '/seller/dashboard' },
    { label: 'Dashboard', href: '/seller/dashboard' },
    { label: 'Analytics', href: '/seller/analytics' },
    { label: 'My Products', href: '/seller/products' },
    { label: 'Payouts', href: '/seller/settings' },
  ],
  'Support': [
    { label: 'Help Center', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Returns', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
};

const SOCIAL_LINKS = [
  { icon: FaTwitter, label: 'Twitter', href: '#', color: 'hover:text-sky-400' },
  { icon: FaInstagram, label: 'Instagram', href: '#', color: 'hover:text-pink-400' },
  { icon: FaFacebook, label: 'Facebook', href: '#', color: 'hover:text-blue-400' },
  { icon: FaYoutube, label: 'YouTube', href: '#', color: 'hover:text-red-400' },
  { icon: FaLinkedin, label: 'LinkedIn', href: '#', color: 'hover:text-blue-500' },
];

const Footer = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setEmail('');
    toast.success('🎉 Subscribed! Welcome to ShopVerse.');
  };

  return (
    <footer className="bg-surface-dark relative">
      {/* Gradient top border */}
      <div className="h-px bg-gradient-primary" />

      <div className="container-custom pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
                <FiShoppingBag className="text-white" size={20} />
              </div>
              <span className="font-display font-black text-2xl gradient-text">ShopVerse</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Shop Everything, Everywhere. Discover millions of products from trusted sellers worldwide — new, used, and refurbished.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 ${social.color} transition-colors duration-200`}
                >
                  <social.icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-primary-400 text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="glass rounded-2xl p-6 mb-10">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <FiMail className="text-white" size={18} />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm">Stay in the loop</h4>
                <p className="text-gray-400 text-xs">Get exclusive deals, new arrivals and more.</p>
              </div>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="input-field text-sm flex-1 md:w-64"
              />
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary px-5 py-2.5 text-sm gap-1.5 flex-shrink-0"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Subscribe <FiArrowRight size={14} /></>
                )}
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} ShopVerse. All rights reserved.
          </p>

          {/* Payment methods */}
          <div className="flex items-center gap-2">
            <span className="text-gray-600 text-xs mr-1">We accept:</span>
            {['Visa', 'Mastercard', 'PayPal', 'Apple Pay', 'Google Pay'].map((method) => (
              <span
                key={method}
                className="px-2 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-400 font-medium"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
