import { motion } from 'framer-motion';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { useAppDispatch } from '@/hooks/useStore';
import { updateQuantity, removeFromCart } from '@/store/cartSlice';
import { CartItem as CartItemType } from '@/store/cartSlice';
import { formatPrice } from '@/utils/helpers';
import toast from 'react-hot-toast';

interface CartItemProps {
  item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
  const dispatch = useAppDispatch();
  const { product, quantity } = item;

  const handleRemove = () => {
    dispatch(removeFromCart(product.id));
    toast.success('Removed from cart');
  };

  const handleQuantityChange = (delta: number) => {
    const newQty = quantity + delta;
    if (newQty < 1) {
      handleRemove();
      return;
    }
    if (newQty > product.stock) {
      toast.error(`Only ${product.stock} in stock`);
      return;
    }
    dispatch(updateQuantity({ productId: product.id, quantity: newQty }));
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, height: 0 }}
      transition={{ duration: 0.3 }}
      className="flex gap-4 p-4 bg-white dark:bg-surface-dark-card rounded-2xl border border-gray-100 dark:border-surface-dark-border"
    >
      {/* Image */}
      <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100 dark:bg-surface-dark-hover">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2">
            {product.name}
          </h4>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleRemove}
            className="flex-shrink-0 text-gray-400 hover:text-red-500 transition-colors p-1"
          >
            <FiTrash2 size={16} />
          </motion.button>
        </div>

        <p className="text-xs text-gray-400 mb-1">{product.brand} • {product.sellerName}</p>

        <div className="flex items-center justify-between mt-3">
          {/* Price */}
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {formatPrice(product.price * quantity)}
            </p>
            {quantity > 1 && (
              <p className="text-xs text-gray-400">{formatPrice(product.price)} each</p>
            )}
          </div>

          {/* Quantity controls */}
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => handleQuantityChange(-1)}
              className="w-8 h-8 rounded-lg border border-gray-200 dark:border-surface-dark-border flex items-center justify-center text-gray-600 dark:text-gray-400 hover:border-primary-400 hover:text-primary-500 transition-colors"
            >
              <FiMinus size={14} />
            </motion.button>
            <span className="w-8 text-center font-semibold text-gray-900 dark:text-white text-sm">
              {quantity}
            </span>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => handleQuantityChange(1)}
              className="w-8 h-8 rounded-lg border border-gray-200 dark:border-surface-dark-border flex items-center justify-center text-gray-600 dark:text-gray-400 hover:border-primary-400 hover:text-primary-500 transition-colors"
            >
              <FiPlus size={14} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItem;
