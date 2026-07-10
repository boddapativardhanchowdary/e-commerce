import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiTrendingUp,
  FiStar,
  FiPackage,
  FiShoppingCart,
  FiZap,
  FiClock,
  FiMail,
  FiCheckCircle,
} from 'react-icons/fi';
import { HiStar } from 'react-icons/hi';
import { FiMessageSquare } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination as SwiperPagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import HeroBanner from '@/components/buyer/HeroBanner';
import ProductCard from '@/components/buyer/ProductCard';
import CategoryCard from '@/components/buyer/CategoryCard';
import ReviewCard from '@/components/buyer/ReviewCard';
import SkeletonLoader from '@/components/common/SkeletonLoader';
import Modal from '@/components/common/Modal';

import {
  DUMMY_PRODUCTS,
  DUMMY_CATEGORIES,
  DUMMY_REVIEWS,
  TESTIMONIALS,
  Product,
} from '@/constants/dummyData';
import { scrollReveal, staggerContainer, staggerItem } from '@/animations/variants';
import { ROUTES } from '@/constants/routes';

// ─── Helpers ─────────────────────────────────────────────────────────────────

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

// ─── Section Header ───────────────────────────────────────────────────────────

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  viewAllLink?: string;
}

const SectionHeader = ({ title, subtitle, viewAllLink }: SectionHeaderProps) => (
  <div className="flex items-center justify-between mb-8">
    <div>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <div className="divider mt-3" />
    </div>
    {viewAllLink && (
      <Link to={viewAllLink} className="btn-ghost text-sm">
        View All <FiArrowRight />
      </Link>
    )}
  </div>
);

// ─── Stats Bar ───────────────────────────────────────────────────────────────

const STATS = [
  { icon: <FiPackage size={24} />, value: '10M+', label: 'Products', color: 'text-indigo-400' },
  { icon: <FiTrendingUp size={24} />, value: '500K+', label: 'Sellers', color: 'text-purple-400' },
  { icon: <FiStar size={24} />, value: '4.9★', label: 'Average Rating', color: 'text-amber-400' },
  { icon: <FiZap size={24} />, value: '2-Day', label: 'Delivery', color: 'text-emerald-400' },
];

const StatsBar = () => (
  <motion.section
    variants={scrollReveal}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="py-6"
  >
    <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 shadow-premium">
      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 divide-y md:divide-y-0">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="flex items-center gap-4 px-6 py-5"
          >
            <div className={`${stat.color} flex-shrink-0`}>{stat.icon}</div>
            <div>
              <p className="text-2xl font-display font-black text-white leading-none">
                {stat.value}
              </p>
              <p className="text-xs text-gray-400 mt-0.5 font-medium">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.section>
);

// ─── Countdown Timer ─────────────────────────────────────────────────────────

const useCountdown = (endTime: Date) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime();
      const diff = endTime.getTime() - now;
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ hours, minutes, seconds });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endTime]);

  return timeLeft;
};

interface TimeUnitProps {
  value: number;
  label: string;
}

const TimeUnit = ({ value, label }: TimeUnitProps) => (
  <div className="flex flex-col items-center">
    <div className="w-16 h-16 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={value}
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 12, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="text-2xl font-display font-black text-white"
        >
          {String(value).padStart(2, '0')}
        </motion.span>
      </AnimatePresence>
    </div>
    <span className="text-xs text-white/60 mt-1 font-medium uppercase tracking-wider">{label}</span>
  </div>
);

// ─── Quick View Modal ─────────────────────────────────────────────────────────

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

const QuickViewModal = ({ product, onClose }: QuickViewModalProps) => {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  return (
    <Modal isOpen={!!product} onClose={onClose} title="Quick View" size="lg">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Image */}
        <div className="md:w-5/12 flex-shrink-0">
          <div className="rounded-xl overflow-hidden bg-gray-800 aspect-square">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 flex flex-col gap-4">
          <div>
            <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
              {product.brand}
            </span>
            <h3 className="text-xl font-display font-bold text-white mt-1 leading-snug">
              {product.name}
            </h3>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <HiStar
                  key={i}
                  size={16}
                  className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-600'}
                />
              ))}
            </div>
            <span className="text-sm text-gray-400">
              {product.rating} ({product.reviews.toLocaleString()} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-display font-black text-white">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="badge bg-red-500 text-white text-xs">
                  -{product.discount}%
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">
            {product.description}
          </p>

          {/* Condition */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Condition:</span>
            <span
              className={`badge ${
                product.condition === 'new'
                  ? 'bg-green-500/20 text-green-400'
                  : product.condition === 'refurbished'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'bg-amber-500/20 text-amber-400'
              }`}
            >
              {product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}
            </span>
          </div>

          {/* Qty + Add to Cart */}
          <div className="flex items-center gap-3 mt-auto">
            <div className="flex items-center gap-2 bg-gray-800 rounded-xl p-1">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-bold transition-colors"
              >
                −
              </button>
              <span className="w-8 text-center text-white font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="w-8 h-8 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-bold transition-colors"
              >
                +
              </button>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 btn-primary py-2.5 text-sm"
              onClick={onClose}
            >
              <FiShoppingCart size={16} />
              Add to Cart
            </motion.button>
          </div>

          <Link
            to={`/buyer/products/${product.id}`}
            className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors"
            onClick={onClose}
          >
            View full details →
          </Link>
        </div>
      </div>
    </Modal>
  );
};

// ─── HomePage ─────────────────────────────────────────────────────────────────

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Offer ends 12h from page load
  const [offerEnd] = useState(() => {
    const d = new Date();
    d.setHours(d.getHours() + 12);
    return d;
  });
  const countdown = useCountdown(offerEnd);

  // Simulate loading
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const featuredProducts = DUMMY_PRODUCTS.filter((p) => p.isFeatured);
  const newArrivals = DUMMY_PRODUCTS.filter((p) => p.isNewArrival);
  const secondHandProducts = DUMMY_PRODUCTS.filter(
    (p) => p.condition === 'used' || p.condition === 'refurbished',
  );
  const bestSellers = DUMMY_PRODUCTS.filter((p) => p.isBestSeller);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      {/* ── Quick View Modal ── */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* ── 1. Hero Banner ── */}
      <section id="hero-banner">
        <HeroBanner />
      </section>

      {/* ── 2. Stats Bar ── */}
      <StatsBar />

      {/* ── 3. Categories ── */}
      <motion.section
        id="categories-section"
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <SectionHeader
          title="Shop by Category"
          subtitle="Find exactly what you're looking for"
          viewAllLink={ROUTES.BUYER_CATEGORIES}
        />
        <Swiper
          modules={[Navigation, SwiperPagination]}
          spaceBetween={16}
          slidesPerView={2}
          navigation
          breakpoints={{
            480:  { slidesPerView: 3 },
            768:  { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
            1280: { slidesPerView: 8 },
          }}
          className="!pb-2"
        >
          {DUMMY_CATEGORIES.map((cat) => (
            <SwiperSlide key={cat.id}>
              <CategoryCard category={cat} />
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.section>

      {/* ── 4. Featured Products ── */}
      <motion.section
        id="featured-products"
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <SectionHeader
          title="Featured Products"
          subtitle="Handpicked for You"
          viewAllLink={ROUTES.BUYER_PRODUCTS}
        />
        {loading ? (
          <SkeletonLoader count={8} columns={4} />
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={staggerItem}>
                <ProductCard
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.section>

      {/* ── 5. Special Offer Banner ── */}
      <motion.section
        id="special-offer"
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-900 via-orange-900 to-amber-900 shadow-premium">
          {/* Animated background orb */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-24 -left-24 w-80 h-80 bg-red-500/20 rounded-full blur-3xl"
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            />
          </div>

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 px-8 md:px-16 py-12">
            {/* Text */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-semibold text-white mb-4">
                  <span className="w-1.5 h-1.5 bg-red-300 rounded-full animate-pulse" />
                  Limited Time Offer
                </span>
                <h2 className="text-4xl md:text-5xl font-display font-black text-white leading-tight mb-3">
                  UP TO{' '}
                  <span className="text-amber-300">40% OFF</span>
                  <br />
                  on Electronics
                </h2>
                <p className="text-white/70 text-base mb-6">
                  Grab the hottest deals before they're gone. Premium brands, unbeatable prices.
                </p>
                <Link
                  to={`${ROUTES.BUYER_PRODUCTS}?category=Electronics&sort=discount`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-gray-900 font-bold rounded-2xl hover:bg-amber-50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
                >
                  <FiZap size={16} className="text-orange-500" />
                  Shop Now
                </Link>
              </motion.div>
            </div>

            {/* Countdown */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="flex items-center gap-1 text-white/60 text-sm font-medium">
                <FiClock size={14} />
                Offer ends in
              </div>
              <div className="flex items-center gap-3">
                <TimeUnit value={countdown.hours} label="hrs" />
                <span className="text-2xl font-black text-white/60 mb-4">:</span>
                <TimeUnit value={countdown.minutes} label="min" />
                <span className="text-2xl font-black text-white/60 mb-4">:</span>
                <TimeUnit value={countdown.seconds} label="sec" />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ── 6. New Arrivals ── */}
      <motion.section
        id="new-arrivals"
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <SectionHeader
          title="New Arrivals"
          subtitle="The latest additions to our catalog"
          viewAllLink={`${ROUTES.BUYER_PRODUCTS}?filter=new`}
        />
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            480:  { slidesPerView: 2 },
            768:  { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="!pb-2"
        >
          {newArrivals.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.section>

      {/* ── 7. Second-Hand Section ── */}
      {secondHandProducts.length > 0 && (
        <motion.section
          id="second-hand"
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Themed header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
                  Sustainable Shopping
                </span>
              </div>
              <h2 className="section-title">
                ♻️{' '}
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Second-Hand Picks
                </span>
              </h2>
              <p className="section-subtitle">Pre-loved items at unbeatable prices</p>
              <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mt-3" />
            </div>
            <Link
              to={`${ROUTES.BUYER_PRODUCTS}?condition=used`}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-emerald-400 border border-emerald-500/30 rounded-xl hover:bg-emerald-500/10 transition-colors text-sm font-semibold"
            >
              View All <FiArrowRight />
            </Link>
          </div>

          {/* Teal accent banner */}
          <div className="mb-6 px-5 py-3 rounded-xl bg-emerald-900/30 border border-emerald-700/30 flex items-center gap-3">
            <span className="text-2xl">🌱</span>
            <p className="text-sm text-emerald-300">
              <strong>Save money. Save the planet.</strong> Every second-hand purchase reduces
              environmental impact. All items are verified by our quality team.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {secondHandProducts.map((product) => (
              <motion.div key={product.id} variants={staggerItem}>
                <ProductCard
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.section>
      )}

      {/* ── 8. Best Sellers ── */}
      {bestSellers.length > 0 && (
        <motion.section
          id="best-sellers"
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Themed header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">
                  Top Rated & Most Loved
                </span>
              </div>
              <h2 className="section-title">
                🔥{' '}
                <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Best Sellers
                </span>
              </h2>
              <p className="section-subtitle">What everyone is buying right now</p>
              <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mt-3" />
            </div>
            <Link
              to={`${ROUTES.BUYER_PRODUCTS}?filter=bestseller`}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-amber-400 border border-amber-500/30 rounded-xl hover:bg-amber-500/10 transition-colors text-sm font-semibold"
            >
              View All <FiArrowRight />
            </Link>
          </div>

          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            navigation
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            breakpoints={{
              480:  { slidesPerView: 2 },
              768:  { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="!pb-2"
          >
            {bestSellers.map((product) => (
              <SwiperSlide key={product.id}>
                <ProductCard
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.section>
      )}

      {/* ── 9. Customer Reviews ── */}
      <motion.section
        id="customer-reviews"
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <SectionHeader
          title="What Our Customers Say"
          subtitle="Genuine reviews from verified buyers"
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {DUMMY_REVIEWS.map((review) => (
            <motion.div key={review.id} variants={staggerItem}>
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* ── 10. Testimonials ── */}
      <motion.section
        id="testimonials"
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="text-center mb-12">
          <h2 className="section-title">Trusted by Millions</h2>
          <p className="section-subtitle">
            Join over 10 million shoppers who love ShopVerse
          </p>
          <div className="flex justify-center mt-3">
            <div className="divider" />
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              variants={staggerItem}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="relative card p-6 group"
            >
              {/* Quote icon */}
              <FiMessageSquare
                size={28}
                className="text-indigo-400/30 absolute top-5 right-5"
              />

              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <HiStar key={i} size={18} className="text-amber-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 italic">
                "{t.comment}"
              </p>

              {/* User */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-surface-dark-border">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/30 group-hover:ring-indigo-500 transition-all"
                />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
                <div className="ml-auto">
                  <span className="badge badge-primary text-xs">✓ Verified</span>
                </div>
              </div>

              {/* Gradient accent on hover */}
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* ── 11. Newsletter ── */}
      <motion.section
        id="newsletter"
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="relative overflow-hidden rounded-3xl bg-gray-950 border border-gray-800 shadow-premium">
          {/* Animated gradient border */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none">
            <div className="absolute inset-0 rounded-3xl"
              style={{
                background: 'linear-gradient(var(--angle, 135deg), #6366f1, #a855f7, #ec4899, #6366f1)',
                padding: '1px',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                animation: 'gradientShift 4s linear infinite',
                backgroundSize: '300% 300%',
              }}
            />
          </div>

          {/* Background orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl" />
          </div>

          <div className="relative flex flex-col items-center text-center px-6 py-16 md:py-20">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-glow"
            >
              <FiMail size={28} className="text-white" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-display font-black text-white mb-3"
            >
              Subscribe for{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Exclusive Deals
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-400 text-base md:text-lg mb-8 max-w-lg"
            >
              Get early access to flash sales, exclusive offers, and new arrivals — straight to your inbox. No spam, ever.
            </motion.p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 px-8 py-4 bg-green-900/40 border border-green-700/50 rounded-2xl"
                >
                  <FiCheckCircle size={22} className="text-green-400" />
                  <span className="text-green-300 font-semibold">
                    You're subscribed! Exclusive deals are on their way 🎉
                  </span>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3 w-full max-w-xl"
                >
                  <div className="relative flex-1">
                    <FiMail
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                    <input
                      type="email"
                      id="newsletter-email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3.5 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300 text-sm"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary whitespace-nowrap"
                  >
                    Subscribe Now
                    <FiArrowRight size={16} />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs text-gray-500"
            >
              {['No spam, ever', 'Unsubscribe anytime', '10M+ subscribers', 'Weekly deals'].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <FiCheckCircle size={12} className="text-indigo-500" />
                    {item}
                  </span>
                ),
              )}
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default HomePage;
