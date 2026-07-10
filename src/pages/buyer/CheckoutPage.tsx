import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiCreditCard, FiMapPin, FiPackage, FiCheckCircle } from 'react-icons/fi';
import { useAppSelector, useAppDispatch } from '@/hooks/useStore';
import { selectCartItems, selectCartTotal, clearCart } from '@/store/cartSlice';
import Modal from '@/components/common/Modal';
import { formatPrice } from '@/utils/helpers';
import toast from 'react-hot-toast';

const STEPS = ['Shipping', 'Payment', 'Review'];

interface ShippingForm { fullName: string; email: string; phone: string; address: string; city: string; state: string; zip: string; country: string; }
interface PaymentForm { cardNumber: string; expiry: string; cvv: string; cardName: string; }

const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartTotal);
  const [step, setStep] = useState(0);
  const [successOpen, setSuccessOpen] = useState(false);
  const [orderId] = useState(`ORD-${Math.floor(Math.random() * 90000) + 10000}`);
  const [shippingData, setShippingData] = useState<ShippingForm | null>(null);
  const [payMethod, setPayMethod] = useState('card');

  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + shipping + subtotal * 0.08;

  const { register: regShip, handleSubmit: handleShip, formState: { errors: errShip } } = useForm<ShippingForm>();
  const { register: regPay, handleSubmit: handlePay, formState: { errors: errPay } } = useForm<PaymentForm>();

  const onShipSubmit = (d: ShippingForm) => { setShippingData(d); setStep(1); };
  const onPaySubmit = (_d: PaymentForm) => { setStep(2); };
  const placeOrder = () => {
    dispatch(clearCart());
    setSuccessOpen(true);
  };

  const inputCls = 'input-field text-sm';

  return (
    <div className="container-custom py-8 max-w-5xl">
      <h1 className="section-title mb-8">Checkout</h1>

      {/* Step indicator */}
      <div className="flex items-center justify-center mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`flex flex-col items-center gap-1`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${i < step ? 'bg-green-500 text-white' : i === step ? 'bg-gradient-primary text-white shadow-glow' : 'bg-gray-200 dark:bg-surface-dark-hover text-gray-400'}`}>
                {i < step ? <FiCheck size={18} /> : i + 1}
              </div>
              <span className={`text-xs font-medium ${i === step ? 'text-primary-500' : 'text-gray-400'}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`w-20 h-0.5 mx-3 mt-[-14px] transition-all duration-500 ${i < step ? 'bg-green-500' : 'bg-gray-200 dark:bg-surface-dark-border'}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Area */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {/* Step 0: Shipping */}
            {step === 0 && (
              <motion.div key="shipping" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
                <div className="card p-6">
                  <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5 flex items-center gap-2"><FiMapPin className="text-primary-500" />Shipping Information</h2>
                  <form onSubmit={handleShip(onShipSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label><input {...regShip('fullName', { required: 'Required' })} className={inputCls} placeholder="Alex Johnson" />{errShip.fullName && <p className="text-red-400 text-xs mt-1">{errShip.fullName.message}</p>}</div>
                      <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label><input {...regShip('email', { required: 'Required' })} type="email" className={inputCls} placeholder="alex@email.com" />{errShip.email && <p className="text-red-400 text-xs mt-1">{errShip.email.message}</p>}</div>
                    </div>
                    <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label><input {...regShip('phone', { required: 'Required' })} className={inputCls} placeholder="+1 (555) 000-0000" /></div>
                    <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label><input {...regShip('address', { required: 'Required' })} className={inputCls} placeholder="123 Main Street, Apt 4B" /></div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City</label><input {...regShip('city', { required: 'Required' })} className={inputCls} placeholder="San Francisco" /></div>
                      <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">State</label><input {...regShip('state', { required: 'Required' })} className={inputCls} placeholder="CA" /></div>
                      <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ZIP</label><input {...regShip('zip', { required: 'Required' })} className={inputCls} placeholder="94105" /></div>
                    </div>
                    <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Country</label><select {...regShip('country')} className={inputCls}><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Australia</option></select></div>
                    <motion.button type="submit" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="btn-primary w-full py-3.5 mt-2">Continue to Payment →</motion.button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <motion.div key="payment" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
                <div className="card p-6">
                  <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5 flex items-center gap-2"><FiCreditCard className="text-primary-500" />Payment Method</h2>
                  {/* Payment method selector */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[{ id: 'card', label: '💳 Card' }, { id: 'paypal', label: '🅿️ PayPal' }, { id: 'apple', label: '🍎 Apple Pay' }].map(m => (
                      <button key={m.id} onClick={() => setPayMethod(m.id)}
                        className={`p-3 rounded-xl border text-sm font-semibold transition-all ${payMethod === m.id ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shadow-glow' : 'border-gray-200 dark:border-surface-dark-border text-gray-600 dark:text-gray-400 hover:border-gray-300'}`}>
                        {m.label}
                      </button>
                    ))}
                  </div>
                  {payMethod === 'card' ? (
                    <form onSubmit={handlePay(onPaySubmit)} className="space-y-4">
                      <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Card Number</label><input {...regPay('cardNumber', { required: 'Required' })} className={inputCls} placeholder="4242 4242 4242 4242" maxLength={19} /></div>
                      <div className="grid grid-cols-2 gap-4">
                        <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Expiry Date</label><input {...regPay('expiry', { required: 'Required' })} className={inputCls} placeholder="MM/YY" maxLength={5} /></div>
                        <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">CVV</label><input {...regPay('cvv', { required: 'Required' })} className={inputCls} placeholder="123" maxLength={4} /></div>
                      </div>
                      <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name on Card</label><input {...regPay('cardName', { required: 'Required' })} className={inputCls} placeholder="Alex Johnson" /></div>
                      <motion.button type="submit" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="btn-primary w-full py-3.5">Review Order →</motion.button>
                    </form>
                  ) : (
                    <div className="text-center py-10">
                      <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">{payMethod === 'paypal' ? 'You will be redirected to PayPal to complete payment.' : 'Use Face ID or Touch ID to pay instantly.'}</p>
                      <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => setStep(2)} className="btn-primary px-10 py-3.5">Continue →</motion.button>
                    </div>
                  )}
                  <button onClick={() => setStep(0)} className="mt-3 text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 w-full text-center transition-colors">← Back to Shipping</button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <motion.div key="review" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}>
                <div className="card p-6">
                  <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5 flex items-center gap-2"><FiPackage className="text-primary-500" />Review Your Order</h2>
                  <div className="space-y-3 mb-5 max-h-64 overflow-y-auto pr-1">
                    {items.map(item => (
                      <div key={item.product.id} className="flex gap-3">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{item.product.name}</p>
                          <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{formatPrice(item.product.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                  {shippingData && (
                    <div className="p-3 bg-gray-50 dark:bg-surface-dark-hover rounded-xl mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <p className="font-medium text-gray-900 dark:text-white mb-1">Shipping to:</p>
                      <p>{shippingData.fullName} — {shippingData.address}, {shippingData.city}, {shippingData.state} {shippingData.zip}</p>
                    </div>
                  )}
                  <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={placeOrder} className="btn-primary w-full py-4 text-base gap-2">
                    <FiCheck size={18} /> Place Order — {formatPrice(total)}
                  </motion.button>
                  <button onClick={() => setStep(1)} className="mt-3 text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 w-full text-center transition-colors">← Back to Payment</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary sidebar */}
        <div className="card p-5 h-fit sticky top-24">
          <h3 className="font-display font-bold text-gray-900 dark:text-white mb-4">Order Summary</h3>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between text-gray-500 dark:text-gray-400"><span>Subtotal ({items.reduce((s,i)=>s+i.quantity,0)} items)</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-gray-500 dark:text-gray-400"><span>Shipping</span><span className={shipping === 0 ? 'text-green-500 font-semibold' : ''}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
            <div className="flex justify-between text-gray-500 dark:text-gray-400"><span>Tax (8%)</span><span>{formatPrice(subtotal * 0.08)}</span></div>
          </div>
          <div className="border-t border-gray-100 dark:border-surface-dark-border pt-3">
            <div className="flex justify-between font-display font-black text-lg text-gray-900 dark:text-white"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal isOpen={successOpen} onClose={() => { setSuccessOpen(false); navigate('/buyer/orders'); }} title="">
        <div className="text-center py-6">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}
            className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-5">
            <FiCheckCircle size={44} className="text-green-500" />
          </motion.div>
          <h2 className="text-2xl font-display font-black text-gray-900 dark:text-white mb-2">Order Placed!</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-1">Thank you for your purchase 🎉</p>
          <p className="text-primary-500 font-bold text-lg mb-6">{orderId}</p>
          <p className="text-sm text-gray-400 mb-8">Estimated delivery: 3-5 business days</p>
          <div className="flex gap-3">
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => { setSuccessOpen(false); navigate('/buyer/orders'); }} className="btn-primary flex-1">Track Order</motion.button>
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => { setSuccessOpen(false); navigate('/buyer/products'); }} className="btn-secondary flex-1">Continue Shopping</motion.button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CheckoutPage;
