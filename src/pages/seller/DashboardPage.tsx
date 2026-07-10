import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiPlusCircle, FiShoppingBag, FiBarChart2, FiMessageSquare, FiTrendingUp } from 'react-icons/fi';
import StatCard from '@/components/seller/StatCard';
import RecentActivity from '@/components/seller/RecentActivity';
import { DUMMY_PRODUCTS } from '@/constants/dummyData';
import { useAppSelector } from '@/hooks/useStore';
import { selectUser } from '@/store/authSlice';
import { formatPrice } from '@/utils/helpers';
import { staggerContainer, staggerItem } from '@/animations/variants';

const topProducts = [...DUMMY_PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 5);
const maxRevenue = Math.max(...topProducts.map(p => p.price * p.reviews));

const QUICK_ACTIONS = [
  { icon: FiPlusCircle, label: 'Add Product', desc: 'List a new product for sale', to: '/seller/products/add', gradient: 'from-primary-500 to-indigo-600' },
  { icon: FiShoppingBag, label: 'View Orders', desc: 'Manage incoming orders', to: '/seller/orders', gradient: 'from-amber-500 to-orange-600' },
  { icon: FiBarChart2, label: 'Analytics', desc: 'View your sales data', to: '/seller/analytics', gradient: 'from-green-500 to-teal-600' },
  { icon: FiMessageSquare, label: 'Messages', desc: 'Chat with customers', to: '/seller/messages', gradient: 'from-purple-500 to-pink-600' },
];

const DashboardPage = () => {
  const user = useAppSelector(selectUser);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
      {/* Welcome header */}
      <motion.div variants={staggerItem} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white">
            Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0]} 👋</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{today}</p>
        </div>
        <Link to="/seller/products/add" className="btn-primary gap-2 self-start">
          <FiPlusCircle size={18} /> Add Product
        </Link>
      </motion.div>

      {/* Stats */}
      <motion.div variants={staggerItem} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Products" value="48" icon={<FiShoppingBag size={22} />} change="8% more" changeType="up" gradient="from-primary-500 to-indigo-600" />
        <StatCard title="Total Sales" value="1,247" icon={<FiBarChart2 size={22} />} change="12% more" changeType="up" gradient="from-amber-500 to-orange-600" />
        <StatCard title="Revenue" value="$184,320" icon={<FiTrendingUp size={22} />} change="23% more" changeType="up" gradient="from-green-500 to-teal-600" />
        <StatCard title="Pending Orders" value="23" icon={<FiShoppingBag size={22} />} change="5 new today" changeType="neutral" gradient="from-purple-500 to-pink-600" />
      </motion.div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <motion.div variants={staggerItem} className="lg:col-span-2">
          <RecentActivity />
        </motion.div>

        {/* Top Products */}
        <motion.div variants={staggerItem} className="card p-5">
          <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg mb-5">Top Products</h3>
          <div className="space-y-4">
            {topProducts.map((product, index) => {
              const revenue = product.price * product.reviews;
              const pct = (revenue / maxRevenue) * 100;
              return (
                <div key={product.id}>
                  <div className="flex items-center gap-3 mb-1.5">
                    <img src={product.images[0]} alt={product.name} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate flex-1">{product.name}</p>
                    <span className="text-xs font-bold text-gray-900 dark:text-white flex-shrink-0">{formatPrice(revenue)}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-surface-dark-hover rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                      className={`h-full rounded-full bg-gradient-to-r ${['from-primary-500 to-indigo-500', 'from-amber-500 to-orange-500', 'from-green-500 to-teal-500', 'from-purple-500 to-pink-500', 'from-rose-500 to-red-500'][index]}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={staggerItem}>
        <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_ACTIONS.map(action => (
            <Link key={action.label} to={action.to}>
              <motion.div whileHover={{ y: -4, scale: 1.02 }} transition={{ duration: 0.2 }}
                className="card p-5 flex items-start gap-4 cursor-pointer group">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${action.gradient} flex items-center justify-center text-white shadow-glow flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <action.icon size={22} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">{action.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{action.desc}</p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DashboardPage;
