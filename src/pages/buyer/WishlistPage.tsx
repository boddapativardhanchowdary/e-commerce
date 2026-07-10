import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiTrash2, FiShoppingCart } from 'react-icons/fi';
import { useAppSelector, useAppDispatch } from '@/hooks/useStore';
import { selectWishlistItems, clearWishlist, removeFromWishlist } from '@/store/wishlistSlice';
import { addToCart } from '@/store/cartSlice';
import ProductCard from '@/components/buyer/ProductCard';
import EmptyState from '@/components/common/EmptyState';
import Breadcrumb from '@/components/common/Breadcrumb';
import { staggerContainer, staggerItem } from '@/animations/variants';
import toast from 'react-hot-toast';

const WishlistPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector(selectWishlistItems);

  if (items.length === 0) {
    return (
      <div className="container-custom py-10">
        <Breadcrumb items={[{ label: 'Wishlist' }]} />
        <EmptyState icon="❤️" title="Your wishlist is empty" description="Save items you love to buy them later." actionLabel="Discover Products" onAction={() => navigate('/buyer/products')} />
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <Breadcrumb items={[{ label: 'Wishlist' }]} />
      <div className="flex items-center justify-between mt-4 mb-8">
        <div>
          <h1 className="section-title flex items-center gap-3">
            <FiHeart className="text-red-500" size={32} /> My Wishlist
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{items.length} saved items</p>
        </div>
        <div className="flex gap-3">
          <motion.button whileTap={{ scale: 0.95 }}
            onClick={() => { items.forEach(p => dispatch(addToCart(p))); toast.success('All items added to cart!'); }}
            className="btn-primary gap-2 text-sm">
            <FiShoppingCart size={15} /> Add All to Cart
          </motion.button>
          <motion.button whileTap={{ scale: 0.95 }}
            onClick={() => { dispatch(clearWishlist()); toast.success('Wishlist cleared'); }}
            className="btn-secondary gap-2 text-sm text-red-500 border-red-200 dark:border-red-800">
            <FiTrash2 size={15} /> Clear All
          </motion.button>
        </div>
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map(product => (
          <motion.div key={product.id} variants={staggerItem}>
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default WishlistPage;
