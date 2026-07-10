import { motion } from 'framer-motion';
import { FiTrendingUp, FiShoppingBag, FiUsers, FiBarChart2 } from 'react-icons/fi';
import StatCard from '@/components/seller/StatCard';
import { DUMMY_PRODUCTS } from '@/constants/dummyData';
import { formatPrice } from '@/utils/helpers';
import { staggerContainer, staggerItem } from '@/animations/variants';

const MONTHLY_DATA = [
  { month: 'Jan', revenue: 12000 }, { month: 'Feb', revenue: 18500 }, { month: 'Mar', revenue: 15200 },
  { month: 'Apr', revenue: 22000 }, { month: 'May', revenue: 19800 }, { month: 'Jun', revenue: 28000 },
  { month: 'Jul', revenue: 25500 }, { month: 'Aug', revenue: 31200 }, { month: 'Sep', revenue: 26800 },
  { month: 'Oct', revenue: 35000 }, { month: 'Nov', revenue: 42000 }, { month: 'Dec', revenue: 38500 },
];
const maxRevenue = Math.max(...MONTHLY_DATA.map(d => d.revenue));

const CATEGORIES = [
  { name: 'Electronics', pct: 45, color: 'bg-primary-500' },
  { name: 'Fashion', pct: 25, color: 'bg-amber-500' },
  { name: 'Sports', pct: 15, color: 'bg-green-500' },
  { name: 'Home & Living', pct: 10, color: 'bg-purple-500' },
  { name: 'Others', pct: 5, color: 'bg-gray-400' },
];

const topProducts = [...DUMMY_PRODUCTS].sort((a, b) => b.price * b.reviews - a.price * a.reviews).slice(0, 5);

const AnalyticsPage = () => (
  <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
    <motion.div variants={staggerItem}>
      <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white">Analytics</h1>
      <p className="text-gray-400 text-sm mt-1">Your store performance at a glance</p>
    </motion.div>

    {/* Stats */}
    <motion.div variants={staggerItem} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <StatCard title="Total Revenue" value="$184,320" icon={<FiTrendingUp size={22} />} change="23% more" changeType="up" gradient="from-green-500 to-teal-600" />
      <StatCard title="Total Orders" value="1,247" icon={<FiShoppingBag size={22} />} change="12% more" changeType="up" gradient="from-primary-500 to-indigo-600" />
      <StatCard title="Customers" value="892" icon={<FiUsers size={22} />} change="8% more" changeType="up" gradient="from-amber-500 to-orange-600" />
      <StatCard title="Growth" value="+23%" icon={<FiBarChart2 size={22} />} change="vs last year" changeType="up" gradient="from-purple-500 to-pink-600" />
    </motion.div>

    {/* Revenue Chart */}
    <motion.div variants={staggerItem} className="card p-6">
      <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6">Monthly Revenue</h2>
      <div className="flex items-end justify-between gap-2 h-48">
        {MONTHLY_DATA.map((d, i) => (
          <div key={d.month} className="flex flex-col items-center gap-1 flex-1">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: 'easeOut' }}
              className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg relative group cursor-pointer hover:from-primary-500 hover:to-indigo-400 transition-colors"
            >
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {formatPrice(d.revenue)}
              </div>
            </motion.div>
            <span className="text-xs text-gray-400">{d.month}</span>
          </div>
        ))}
      </div>
    </motion.div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Category breakdown */}
      <motion.div variants={staggerItem} className="card p-6">
        <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5">Sales by Category</h2>
        <div className="space-y-4">
          {CATEGORIES.map((cat, i) => (
            <div key={cat.name}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-700 dark:text-gray-300">{cat.name}</span>
                <span className="text-gray-500">{cat.pct}%</span>
              </div>
              <div className="h-2 bg-gray-100 dark:bg-surface-dark-hover rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${cat.pct}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                  className={`h-full rounded-full ${cat.color}`} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Top Products */}
      <motion.div variants={staggerItem} className="card p-6">
        <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5">Top Revenue Products</h2>
        <div className="space-y-3">
          {topProducts.map((p, i) => (
            <div key={p.id} className="flex items-center gap-3">
              <span className="w-6 text-sm font-bold text-gray-400">#{i + 1}</span>
              <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{p.name}</p>
                <p className="text-xs text-gray-400">{p.reviews} sales</p>
              </div>
              <span className="font-bold text-green-500 text-sm">{formatPrice(p.price * p.reviews)}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </motion.div>
);

export default AnalyticsPage;
