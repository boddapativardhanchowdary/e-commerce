import { motion } from 'framer-motion';
import { staggerItem } from '@/animations/variants';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  color?: string;
  gradient?: string;
}

const StatCard = ({
  title,
  value,
  icon,
  change,
  changeType = 'neutral',
  gradient = 'from-primary-500 to-primary-700',
}: StatCardProps) => (
  <motion.div
    variants={staggerItem}
    whileHover={{ y: -4, scale: 1.02 }}
    transition={{ duration: 0.2 }}
    className="card p-5 overflow-hidden relative"
  >
    {/* Gradient bg blob */}
    <div className={`absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br ${gradient} rounded-full opacity-10 blur-xl`} />

    <div className="flex items-start justify-between mb-4">
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</p>
        <motion.p
          className="text-3xl font-display font-black text-gray-900 dark:text-white mt-1"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {value}
        </motion.p>
      </div>
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-glow flex-shrink-0`}>
        {icon}
      </div>
    </div>

    {change && (
      <div className={`flex items-center gap-1.5 text-sm font-semibold ${
        changeType === 'up' ? 'text-green-500' :
        changeType === 'down' ? 'text-red-500' :
        'text-gray-400'
      }`}>
        <span>{changeType === 'up' ? '↑' : changeType === 'down' ? '↓' : '→'}</span>
        <span>{change}</span>
        <span className="text-gray-400 font-normal">vs last month</span>
      </div>
    )}
  </motion.div>
);

export default StatCard;
