import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiTrash2, FiArrowLeft, FiTag } from 'react-icons/fi';
import { useAppSelector, useAppDispatch } from '@/hooks/useStore';
import { selectCartItems, selectCartTotal, clearCart } from '@/store/cartSlice';
import CartItem from '@/components/buyer/CartItem';
import EmptyState from '@/components/common/EmptyState';
import Breadcrumb from '@/components/common/Breadcrumb';
import { formatPrice } from '@/utils/helpers';
import toast from 'react-hot-toast';

const CartPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartTotal);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = subtotal + shipping + tax - discount;

  const handlePromo = () => {
    if (promoCode.toLowerCase() === 'shopverse10') { setPromoApplied(true); toast.success('🎉 10% discount applied!'); }
    else toast.error('Invalid promo code');
  };

  if (items.length === 0) {
    return (
      <div className="container-custom py-10">
        <Breadcrumb items={[{ label: 'Cart' }]} />
        <EmptyState icon="🛒" title="Your cart is empty" description="Looks like you haven't added anything yet. Start exploring our products!" actionLabel="Browse Products" onAction={() => navigate('/buyer/products')} />
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <Breadcrumb items={[{ label: 'Shopping Cart' }]} />
      <div className="flex items-center justify-between mt-4 mb-8">
        <h1 className="section-title">Shopping Cart <span className="text-2xl text-gray-400 font-normal ml-2">({items.reduce((s, i) => s + i.quantity, 0)} items)</span></h1>
        <motion.button whileTap={{ scale: 0.95 }} onClick={() => { dispatch(clearCart()); toast.success('Cart cleared'); }}
          className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 font-medium transition-colors">
          <FiTrash2 size={15} /> Clear Cart
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map(item => <CartItem key={item.product.id} item={item} />)}
          </AnimatePresence>
          <Link to="/buyer/products" className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium text-sm mt-2">
            <FiArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="font-display font-bold text-gray-900 dark:text-white text-xl mb-6">Order Summary</h2>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Subtotal</span><span className="font-semibold text-gray-900 dark:text-white">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-500 font-semibold' : 'font-semibold text-gray-900 dark:text-white'}>
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </span>
              </div>
              {shipping === 0 && <p className="text-xs text-green-500 -mt-1">🎉 You qualify for free shipping!</p>}
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Tax (8%)</span><span className="font-semibold text-gray-900 dark:text-white">{formatPrice(tax)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-green-500">
                  <span>Promo (SHOPVERSE10)</span><span className="font-semibold">-{formatPrice(discount)}</span>
                </div>
              )}
            </div>

            {/* Promo code */}
            {!promoApplied && (
              <div className="flex gap-2 mb-5">
                <div className="relative flex-1">
                  <FiTag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input value={promoCode} onChange={e => setPromoCode(e.target.value)} placeholder="Promo code"
                    className="input-field pl-8 text-sm" onKeyDown={e => e.key === 'Enter' && handlePromo()} />
                </div>
                <button onClick={handlePromo} className="btn-secondary px-4 py-2 text-sm">Apply</button>
              </div>
            )}

            <div className="border-t border-gray-100 dark:border-surface-dark-border pt-4 mb-6">
              <div className="flex justify-between text-xl font-display font-black text-gray-900 dark:text-white">
                <span>Total</span><span>{formatPrice(total)}</span>
              </div>
            </div>

            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/buyer/checkout')} className="btn-primary w-full py-4 text-base gap-2">
              <FiShoppingBag size={18} /> Proceed to Checkout
            </motion.button>
            <p className="text-center text-xs text-gray-400 mt-3">🔒 Secure checkout. All major cards accepted.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
