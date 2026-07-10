import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FiShoppingBag,
  FiShoppingCart,
  FiBarChart2,
  FiPackage,
  FiStar,
  FiArrowRight,
  FiZap,
  FiCheck,
  FiTruck,
} from 'react-icons/fi';
import { useAppDispatch } from '@/hooks/useStore';
import { loginSuccess } from '@/store/authSlice';
import { DUMMY_BUYER, DUMMY_SELLER } from '@/constants/dummyData';
import { ROUTES } from '@/constants/routes';
import toast from 'react-hot-toast';
import { staggerContainer, staggerItem } from '@/animations/variants';

// ============================================================
// TYPES
// ============================================================

interface TrustBadge {
  icon: React.ReactNode;
  label: string;
  value: string;
}

interface Feature {
  label: string;
}

// ============================================================
// DATA
// ============================================================

const trustBadges: TrustBadge[] = [
  { icon: <FiPackage />, value: '10M+', label: 'Products' },
  { icon: <FiShoppingBag />, value: '500K+', label: 'Sellers' },
  { icon: <FiStar />, value: '4.9★', label: 'Rating' },
  { icon: <FiTruck />, value: 'Free', label: 'Shipping' },
];

const buyerFeatures: Feature[] = [
  { label: 'New & Second-Hand Products' },
  { label: 'Wishlist & Cart' },
  { label: 'Order Tracking' },
  { label: 'Secure Checkout' },
];

const sellerFeatures: Feature[] = [
  { label: 'Product Management' },
  { label: 'Sales Analytics' },
  { label: 'Order Management' },
  { label: 'Seller Dashboard' },
];

// ============================================================
// FLOATING PARTICLES
// ============================================================

const Particles = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full"
        style={{
          width: `${(i % 3) + 2}px`,
          height: `${(i % 3) + 2}px`,
          left: `${(i * 5) % 100}%`,
          top: `${(i * 7) % 100}%`,
          background: i % 3 === 0
            ? 'rgba(99,102,241,0.6)'
            : i % 3 === 1
            ? 'rgba(168,85,247,0.5)'
            : 'rgba(255,255,255,0.3)',
        }}
        animate={{
          y: [-30, 30, -30],
          x: [-10, 10, -10],
          opacity: [0.2, 0.8, 0.2],
        }}
        transition={{
          duration: 4 + (i % 4),
          repeat: Infinity,
          delay: i * 0.3,
          ease: 'easeInOut',
        }}
      />
    ))}
  </div>
);

// ============================================================
// GRADIENT BLOBS
// ============================================================

const GradientBlobs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div
      className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[120px]"
      style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)' }}
      animate={{ scale: [1, 1.2, 1], x: [0, 40, 0], y: [0, -30, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full blur-[120px]"
      style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)' }}
      animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, 30, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
    />
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[100px]"
      style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)' }}
      animate={{ scale: [1, 1.4, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
    />
  </div>
);

// ============================================================
// LANDING PAGE
// ============================================================

const LandingPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleBuyerClick = () => {
    dispatch(
      loginSuccess({
        user: DUMMY_BUYER,
        token: 'buyer-demo-token',
        role: 'buyer',
      })
    );
    toast.success('Welcome back, Shopper! 🛍️', {
      duration: 3000,
      style: {
        background: '#1e1e3a',
        color: '#fff',
        border: '1px solid rgba(99,102,241,0.4)',
      },
    });
    navigate(ROUTES.BUYER_HOME);
  };

  const handleSellerClick = () => {
    dispatch(
      loginSuccess({
        user: DUMMY_SELLER,
        token: 'seller-demo-token',
        role: 'seller',
      })
    );
    toast.success('Welcome back, Seller! 🏪', {
      duration: 3000,
      style: {
        background: '#1e1e3a',
        color: '#fff',
        border: '1px solid rgba(245,158,11,0.4)',
      },
    });
    navigate(ROUTES.SELLER_DASHBOARD);
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #0f0f2e 40%, #1a0a2e 70%, #0a0a1a 100%)' }}
    >
      {/* Background */}
      <GradientBlobs />
      <Particles />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6"
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
          >
            <FiShoppingBag className="text-white" size={20} />
          </motion.div>
          <span className="font-display font-black text-2xl text-white tracking-tight">
            Shop
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #818cf8, #c084fc)' }}
            >
              Verse
            </span>
          </span>
        </div>

        <motion.div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-300"
          style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Live Demo
        </motion.div>
      </motion.header>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8">

        {/* Hero text */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center mb-12 max-w-4xl mx-auto"
        >
          <motion.div
            variants={staggerItem}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
            style={{
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.3)',
              color: '#a5b4fc',
            }}
          >
            <FiZap size={14} className="text-amber-400" />
            The Future of E-Commerce is Here
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="text-5xl md:text-7xl font-display font-black text-white mb-4 leading-tight"
          >
            Welcome to{' '}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #f472b6 100%)' }}
            >
              ShopVerse
            </span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="text-xl md:text-2xl font-medium"
            style={{ color: 'rgba(148,163,184,0.9)' }}
          >
            Your Premium Shopping Experience
          </motion.p>

          <motion.p
            variants={staggerItem}
            className="text-base mt-3 max-w-xl mx-auto"
            style={{ color: 'rgba(100,116,139,0.9)' }}
          >
            Choose your role to get started. No sign-up required — jump right in!
          </motion.p>
        </motion.div>

        {/* Role cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl"
        >
          {/* ── BUYER CARD ── */}
          <motion.div
            variants={staggerItem}
            whileHover={{ scale: 1.03, y: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBuyerClick}
            id="buyer-card"
            className="relative cursor-pointer rounded-3xl p-0.5 group"
            style={{
              background:
                'linear-gradient(135deg, rgba(99,102,241,0.6), rgba(168,85,247,0.4), rgba(99,102,241,0.1))',
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
              style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.4), rgba(168,85,247,0.3))' }}
            />
            <div
              className="relative rounded-[22px] p-8 h-full flex flex-col"
              style={{ background: 'linear-gradient(135deg, rgba(15,15,40,0.95), rgba(20,12,40,0.95))' }}
            >
              <div
                className="self-start mb-6 px-3 py-1 rounded-full text-xs font-bold tracking-wider"
                style={{
                  background: 'rgba(99,102,241,0.15)',
                  color: '#a5b4fc',
                  border: '1px solid rgba(99,102,241,0.3)',
                }}
              >
                BUYER
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="text-6xl mb-6 select-none"
              >
                🛒
              </motion.div>

              <h2 className="text-3xl font-display font-black text-white mb-3">Shop & Discover</h2>

              <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(148,163,184,0.8)' }}>
                Browse thousands of products, discover deals, track orders, and enjoy a premium shopping
                experience.
              </p>

              <ul className="space-y-2.5 mb-8">
                {buyerFeatures.map((feat) => (
                  <li
                    key={feat.label}
                    className="flex items-center gap-2.5 text-sm"
                    style={{ color: 'rgba(203,213,225,0.9)' }}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.4)' }}
                    >
                      <FiCheck size={10} className="text-indigo-400" />
                    </span>
                    {feat.label}
                  </li>
                ))}
              </ul>

              <button
                id="buyer-cta-btn"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-white text-sm transition-all duration-300 hover:brightness-110"
                style={{
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  boxShadow: '0 0 30px rgba(99,102,241,0.3)',
                }}
              >
                <FiShoppingCart size={16} />
                Start Shopping
                <FiArrowRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* ── SELLER CARD ── */}
          <motion.div
            variants={staggerItem}
            whileHover={{ scale: 1.03, y: -8 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSellerClick}
            id="seller-card"
            className="relative cursor-pointer rounded-3xl p-0.5 group"
            style={{
              background:
                'linear-gradient(135deg, rgba(245,158,11,0.6), rgba(251,146,60,0.4), rgba(245,158,11,0.1))',
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
              style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.4), rgba(251,146,60,0.3))' }}
            />
            <div
              className="relative rounded-[22px] p-8 h-full flex flex-col"
              style={{ background: 'linear-gradient(135deg, rgba(20,12,5,0.95), rgba(25,15,5,0.95))' }}
            >
              <div
                className="self-start mb-6 px-3 py-1 rounded-full text-xs font-bold tracking-wider"
                style={{
                  background: 'rgba(245,158,11,0.15)',
                  color: '#fbbf24',
                  border: '1px solid rgba(245,158,11,0.3)',
                }}
              >
                SELLER
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="text-6xl mb-6 select-none"
              >
                🏪
              </motion.div>

              <h2 className="text-3xl font-display font-black text-white mb-3">Sell & Grow</h2>

              <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(148,163,184,0.8)' }}>
                List your products, manage inventory, track sales, and grow your business with powerful
                analytics.
              </p>

              <ul className="space-y-2.5 mb-8">
                {sellerFeatures.map((feat) => (
                  <li
                    key={feat.label}
                    className="flex items-center gap-2.5 text-sm"
                    style={{ color: 'rgba(203,213,225,0.9)' }}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(245,158,11,0.2)', border: '1px solid rgba(245,158,11,0.4)' }}
                    >
                      <FiCheck size={10} className="text-amber-400" />
                    </span>
                    {feat.label}
                  </li>
                ))}
              </ul>

              <button
                id="seller-cta-btn"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-white text-sm transition-all duration-300 hover:brightness-110"
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #fb923c)',
                  boxShadow: '0 0 30px rgba(245,158,11,0.3)',
                }}
              >
                <FiBarChart2 size={16} />
                Start Selling
                <FiArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-6 mt-14"
        >
          {trustBadges.map((badge) => (
            <motion.div
              key={badge.label}
              whileHover={{ scale: 1.08, y: -3 }}
              className="flex flex-col items-center gap-1 px-6 py-4 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <span className="text-indigo-400 text-lg">{badge.icon}</span>
              <span className="text-white font-display font-bold text-xl">{badge.value}</span>
              <span className="text-gray-500 text-xs font-medium">{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 text-center py-6 text-gray-600 text-xs"
      >
        © 2025 ShopVerse · Premium E-Commerce Platform
      </motion.div>
    </div>
  );
};

export default LandingPage;
