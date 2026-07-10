import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import { DUMMY_ORDERS } from '@/constants/dummyData';
import { formatDateShort, formatPrice, getOrderStatusBadge } from '@/utils/helpers';
import { staggerContainer, staggerItem } from '@/animations/variants';
import toast from 'react-hot-toast';

const TABS = ['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered'];
const STATUS_OPTIONS = ['Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

const SellerOrdersPage = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [orders, setOrders] = useState(DUMMY_ORDERS);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = activeTab === 'All' ? orders : orders.filter(o => o.status.toLowerCase() === activeTab.toLowerCase());

  const updateStatus = (orderId: string, status: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: status.toLowerCase() as typeof o.status } : o));
    setOpenMenu(null);
    toast.success(`Order ${orderId} marked as ${status}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white">Orders</h1>
        <p className="text-gray-400 text-sm mt-1">Manage and fulfill customer orders</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {TABS.map(tab => {
          const count = tab === 'All' ? orders.length : orders.filter(o => o.status.toLowerCase() === tab.toLowerCase()).length;
          return (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTab === tab ? 'bg-gradient-primary text-white shadow-glow' : 'bg-gray-100 dark:bg-surface-dark-hover text-gray-600 dark:text-gray-400'}`}>
              {tab} {count > 0 && <span className="ml-1 text-xs opacity-70">({count})</span>}
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-surface-dark-hover">
              <tr>
                {['Order ID', 'Customer', 'Products', 'Amount', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <motion.tbody variants={staggerContainer} initial="hidden" animate="visible" className="divide-y divide-gray-100 dark:divide-surface-dark-border">
              {filtered.map(order => {
                const badge = getOrderStatusBadge(order.status);
                return (
                  <motion.tr key={order.id} variants={staggerItem} className="hover:bg-gray-50 dark:hover:bg-surface-dark-hover transition-colors">
                    <td className="px-4 py-3 text-sm font-bold text-gray-900 dark:text-white">{order.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-100 dark:bg-primary-950/30 rounded-full flex items-center justify-center text-primary-600 dark:text-primary-400 text-xs font-bold flex-shrink-0">
                          {order.buyerName[0]}
                        </div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{order.buyerName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        {order.products.slice(0, 2).map(p => (
                          <img key={p.productId} src={p.productImage} alt={p.productName} className="w-8 h-8 rounded-lg object-cover" />
                        ))}
                        {order.products.length > 2 && <span className="text-xs text-gray-400 ml-1">+{order.products.length - 2}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm font-bold text-gray-900 dark:text-white">{formatPrice(order.total)}</td>
                    <td className="px-4 py-3"><span className={badge.className}>{badge.label}</span></td>
                    <td className="px-4 py-3 text-xs text-gray-400">{formatDateShort(order.createdAt)}</td>
                    <td className="px-4 py-3">
                      <div className="relative">
                        <button onClick={() => setOpenMenu(openMenu === order.id ? null : order.id)}
                          className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors font-medium">
                          Update <FiChevronDown size={14} />
                        </button>
                        {openMenu === order.id && (
                          <div className="absolute left-0 top-full mt-1 w-36 bg-white dark:bg-surface-dark-card rounded-xl shadow-premium border border-gray-100 dark:border-surface-dark-border overflow-hidden z-20">
                            {STATUS_OPTIONS.map(s => (
                              <button key={s} onClick={() => updateStatus(order.id, s)}
                                className="block w-full px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-surface-dark-hover text-left transition-colors">
                                {s}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </motion.tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-gray-400">
              <p className="text-4xl mb-3">📭</p>
              <p className="font-semibold">No orders in this category</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerOrdersPage;
