import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPackage, FiChevronDown, FiChevronUp, FiRefreshCw } from 'react-icons/fi';
import { DUMMY_ORDERS } from '@/constants/dummyData';
import { formatDateShort, formatPrice, getOrderStatusBadge } from '@/utils/helpers';
import Breadcrumb from '@/components/common/Breadcrumb';
import EmptyState from '@/components/common/EmptyState';
import { staggerContainer, staggerItem } from '@/animations/variants';

const TABS = ['All', 'Pending', 'Shipped', 'Delivered', 'Cancelled'];

const OrdersPage = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = activeTab === 'All' ? DUMMY_ORDERS : DUMMY_ORDERS.filter(o => o.status.toLowerCase() === activeTab.toLowerCase());

  return (
    <div className="container-custom py-8">
      <Breadcrumb items={[{ label: 'My Orders' }]} />
      <div className="flex items-center gap-3 mt-4 mb-8">
        <FiPackage size={28} className="text-primary-500" />
        <h1 className="section-title">My Orders</h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {TABS.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${activeTab === tab ? 'bg-gradient-primary text-white shadow-glow' : 'bg-gray-100 dark:bg-surface-dark-hover text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-surface-dark-border'}`}>
            {tab}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="📦" title="No orders found" description="You haven't placed any orders yet." actionLabel="Start Shopping" onAction={() => window.location.href = '/buyer/products'} />
      ) : (
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-4">
          {filtered.map(order => {
            const badge = getOrderStatusBadge(order.status);
            const isExpanded = expandedId === order.id;
            return (
              <motion.div key={order.id} variants={staggerItem} className="card overflow-hidden">
                {/* Order Header */}
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : order.id)}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-50 dark:bg-primary-950/30 rounded-xl flex items-center justify-center">
                      <FiPackage className="text-primary-500" size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-gray-900 dark:text-white">{order.id}</p>
                        <span className={badge.className}>{badge.label}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{formatDateShort(order.createdAt)} • Est. delivery: {formatDateShort(order.estimatedDelivery)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-bold text-lg text-gray-900 dark:text-white">{formatPrice(order.total)}</p>
                      <p className="text-xs text-gray-400">{order.products.length} item(s)</p>
                    </div>
                    {isExpanded ? <FiChevronUp className="text-gray-400" /> : <FiChevronDown className="text-gray-400" />}
                  </div>
                </div>

                {/* Order Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-t border-gray-100 dark:border-surface-dark-border">
                      <div className="p-5 space-y-4">
                        {/* Products */}
                        <div className="space-y-3">
                          {order.products.map(item => (
                            <div key={item.productId} className="flex gap-3 items-center">
                              <img src={item.productImage} alt={item.productName} className="w-12 h-12 rounded-xl object-cover" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{item.productName}</p>
                                <p className="text-xs text-gray-400">Qty: {item.quantity} × {formatPrice(item.price)}</p>
                              </div>
                              <p className="font-bold text-gray-900 dark:text-white text-sm">{formatPrice(item.price * item.quantity)}</p>
                            </div>
                          ))}
                        </div>
                        {/* Shipping + Payment info */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                          <div className="p-3 bg-gray-50 dark:bg-surface-dark-hover rounded-xl">
                            <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Shipping Address</p>
                            <p className="text-gray-500">{order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state}</p>
                          </div>
                          <div className="p-3 bg-gray-50 dark:bg-surface-dark-hover rounded-xl">
                            <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">Payment</p>
                            <p className="text-gray-500">{order.paymentMethod}</p>
                          </div>
                        </div>
                        {/* Actions */}
                        <div className="flex gap-3">
                          <button className="btn-secondary gap-1.5 text-sm py-2 px-4"><FiRefreshCw size={14} /> Reorder</button>
                          {order.status === 'delivered' && <button className="btn-ghost text-sm py-2 px-4">Leave Review</button>}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};

export default OrdersPage;
