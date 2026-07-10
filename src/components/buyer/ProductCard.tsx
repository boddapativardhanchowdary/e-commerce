import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiEye, FiStar } from 'react-icons/fi';
import { HiStar } from 'react-icons/hi';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { addToCart } from '@/store/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '@/store/wishlistSlice';
import { Product } from '@/constants/dummyData';
import { formatPrice, getConditionBadge } from '@/utils/helpers';
import { ROUTES } from '@/constants/routes';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

const ProductCard = ({ product, onQuickView }: ProductCardProps) => {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector(selectIsWishlisted(product.id));
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const conditionBadge = getConditionBadge(product.condition);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success(`${product.name.slice(0, 30)}... added to cart!`, {
      icon: '🛒',
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    toast.success(
      isWishlisted ? 'Removed from wishlist' : 'Added to wishlist! ❤️',
    );
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group card overflow-hidden cursor-pointer"
    >
      <Link to={`/buyer/products/${product.id}`}>
        {/* Image container */}
        <div className="relative overflow-hidden bg-gray-100 dark:bg-surface-dark-hover aspect-[4/3]">
          {/* Skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 skeleton" />
          )}

          <motion.img
            src={product.images[0]}
            alt={product.name}
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            animate={{ scale: isHovered ? 1.08 : 1 }}
            transition={{ duration: 0.5 }}
          />

          {/* Overlay actions */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 bg-black/30 flex items-center justify-center gap-3"
              >
                <motion.button
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ delay: 0.05 }}
                  onClick={handleQuickView}
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-50 transition-colors"
                  title="Quick View"
                >
                  <FiEye size={18} className="text-gray-700" />
                </motion.button>
                <motion.button
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ delay: 0.1 }}
                  onClick={handleAddToCart}
                  className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center shadow-lg hover:bg-primary-600 transition-colors"
                  title="Add to Cart"
                >
                  <FiShoppingCart size={18} className="text-white" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            <span className={conditionBadge.className}>{conditionBadge.label}</span>
            {product.discount > 0 && (
              <span className="badge bg-red-500 text-white">-{product.discount}%</span>
            )}
            {product.isBestSeller && (
              <span className="badge bg-amber-500 text-white">Best Seller</span>
            )}
          </div>

          {/* Wishlist button */}
          <motion.button
            onClick={handleWishlist}
            whileTap={{ scale: 0.85 }}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${
              isWishlisted
                ? 'bg-red-500 text-white'
                : 'bg-white/80 text-gray-600 hover:bg-red-50 hover:text-red-500'
            }`}
          >
            <FiHeart size={16} className={isWishlisted ? 'fill-current' : ''} />
          </motion.button>
        </div>

        {/* Card content */}
        <div className="p-4">
          {/* Brand + seller */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-primary-500 uppercase tracking-wide">
              {product.brand}
            </span>
            <span className="text-xs text-gray-400 truncate max-w-[100px]">
              {product.sellerName}
            </span>
          </div>

          {/* Name */}
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-snug mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <HiStar
                  key={i}
                  size={14}
                  className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">
              {product.rating} ({product.reviews.toLocaleString()})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Add to cart button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            className="w-full btn-primary py-2.5 text-sm"
          >
            <FiShoppingCart size={15} />
            Add to Cart
          </motion.button>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
