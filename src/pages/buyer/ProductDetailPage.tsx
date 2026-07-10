import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiShare2, FiStar, FiTruck, FiShield, FiRefreshCw, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { HiStar } from 'react-icons/hi';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { addToCart } from '@/store/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '@/store/wishlistSlice';
import { DUMMY_PRODUCTS, DUMMY_REVIEWS, Product } from '@/constants/dummyData';
import { formatPrice, getConditionBadge } from '@/utils/helpers';
import Breadcrumb from '@/components/common/Breadcrumb';
import ReviewCard from '@/components/buyer/ReviewCard';
import ProductCard from '@/components/buyer/ProductCard';
import { ProductDetailSkeleton } from '@/components/common/SkeletonLoader';
import toast from 'react-hot-toast';

const TABS = ['Description', 'Specifications', 'Reviews'];

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');
  const isWishlisted = useAppSelector(selectIsWishlisted(id || ''));

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const found = DUMMY_PRODUCTS.find(p => p.id === id);
      setProduct(found || null);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) return <div className="container-custom py-8"><ProductDetailSkeleton /></div>;
  if (!product) return (
    <div className="container-custom py-20 text-center">
      <p className="text-5xl mb-4">😕</p>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Product not found</h2>
      <button onClick={() => navigate('/buyer/products')} className="btn-primary mt-4">Browse Products</button>
    </div>
  );

  const conditionBadge = getConditionBadge(product.condition);
  const reviews = DUMMY_REVIEWS.filter(r => r.productId === product.id);
  const related = DUMMY_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) dispatch(addToCart(product));
    toast.success(`${quantity}x ${product.name.slice(0, 25)}... added! 🛒`);
  };

  return (
    <div className="container-custom py-8">
      <Breadcrumb items={[{ label: 'Products', href: '/buyer/products' }, { label: product.name }]} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-8">
        {/* Image Gallery */}
        <div>
          <div className="relative rounded-3xl overflow-hidden bg-gray-100 dark:bg-surface-dark-hover aspect-square group">
            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {product.discount > 0 && (
              <div className="absolute top-4 left-4 badge bg-red-500 text-white text-sm px-3 py-1">
                -{product.discount}% OFF
              </div>
            )}
            {product.images.length > 1 && (
              <>
                <button onClick={() => setSelectedImage(i => Math.max(0, i - 1))} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 dark:bg-black/50 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <FiChevronLeft size={18} />
                </button>
                <button onClick={() => setSelectedImage(i => Math.min(product.images.length - 1, i + 1))} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 dark:bg-black/50 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <FiChevronRight size={18} />
                </button>
              </>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3 mt-3">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-primary-500 shadow-glow' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                  <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={conditionBadge.className}>{conditionBadge.label}</span>
            <span className="text-sm font-semibold text-primary-500 uppercase">{product.brand}</span>
          </div>

          <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white mb-3 leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <HiStar key={i} size={18} className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-300'} />
              ))}
            </div>
            <span className="font-bold text-gray-900 dark:text-white">{product.rating}</span>
            <span className="text-gray-500">({product.reviews.toLocaleString()} reviews)</span>
            <span className={`text-sm font-semibold ${product.stock > 10 ? 'text-green-500' : product.stock > 0 ? 'text-amber-500' : 'text-red-500'}`}>
              {product.stock > 10 ? '✓ In Stock' : product.stock > 0 ? `⚠ Only ${product.stock} left` : '✗ Out of Stock'}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 dark:bg-surface-dark-hover rounded-2xl">
            <span className="text-4xl font-display font-black text-gray-900 dark:text-white">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <div className="flex flex-col">
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                <span className="text-green-500 text-sm font-semibold">You save {formatPrice(product.originalPrice - product.price)}</span>
              </div>
            )}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantity:</span>
            <div className="flex items-center gap-2">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-9 h-9 rounded-xl border border-gray-200 dark:border-surface-dark-border flex items-center justify-center hover:border-primary-400 text-gray-600 dark:text-gray-400 transition-colors text-lg font-bold">−</button>
              <span className="w-12 text-center font-bold text-gray-900 dark:text-white text-lg">{quantity}</span>
              <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="w-9 h-9 rounded-xl border border-gray-200 dark:border-surface-dark-border flex items-center justify-center hover:border-primary-400 text-gray-600 dark:text-gray-400 transition-colors text-lg font-bold">+</button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-6">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleAddToCart} disabled={product.stock === 0}
              className="btn-primary flex-1 py-3.5 text-base gap-2">
              <FiShoppingCart size={20} /> Add to Cart
            </motion.button>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => { dispatch(toggleWishlist(product)); toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist ❤️'); }}
              className={`btn-secondary px-5 ${isWishlisted ? 'text-red-500 border-red-200 dark:border-red-800' : ''}`}>
              <FiHeart size={20} className={isWishlisted ? 'fill-current' : ''} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }}
              className="btn-secondary px-5"><FiShare2 size={20} /></motion.button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[{ icon: FiTruck, label: 'Free Shipping', sub: 'On orders > $50' }, { icon: FiShield, label: 'Secure Payment', sub: '100% protected' }, { icon: FiRefreshCw, label: 'Easy Returns', sub: '30-day policy' }].map((b) => (
              <div key={b.label} className="text-center p-3 bg-gray-50 dark:bg-surface-dark-hover rounded-xl">
                <b.icon size={20} className="text-primary-500 mx-auto mb-1" />
                <p className="text-xs font-semibold text-gray-900 dark:text-white">{b.label}</p>
                <p className="text-xs text-gray-400">{b.sub}</p>
              </div>
            ))}
          </div>

          {/* Seller Info */}
          <div className="p-4 border border-gray-100 dark:border-surface-dark-border rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-sm">
              {product.sellerName[0]}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{product.sellerName}</p>
              <div className="flex items-center gap-1">
                <HiStar size={12} className="text-amber-400" />
                <span className="text-xs text-gray-500">{product.sellerRating} seller rating</span>
              </div>
            </div>
            <span className="badge-success ml-auto">Verified</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <div className="flex border-b border-gray-200 dark:border-surface-dark-border gap-0">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-semibold text-sm border-b-2 transition-all duration-200 ${activeTab === tab ? 'border-primary-500 text-primary-500' : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>
              {tab} {tab === 'Reviews' && `(${reviews.length})`}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6">
            {activeTab === 'Description' && (
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">{product.description}</p>
            )}
            {activeTab === 'Specifications' && (
              <div className="max-w-lg">
                <table className="w-full">
                  <tbody className="divide-y divide-gray-100 dark:divide-surface-dark-border">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <tr key={key}>
                        <td className="py-3 pr-6 text-sm font-medium text-gray-500 dark:text-gray-400 w-36">{key}</td>
                        <td className="py-3 text-sm text-gray-900 dark:text-white font-medium">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {activeTab === 'Reviews' && (
              <div>
                {reviews.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {reviews.map(r => <ReviewCard key={r.id} review={r} />)}
                  </div>
                ) : (
                  <p className="text-gray-400 py-8 text-center">No reviews yet for this product.</p>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="section-title mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
