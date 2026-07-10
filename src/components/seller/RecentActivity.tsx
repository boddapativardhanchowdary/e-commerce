import { motion } from 'framer-motion';
import { RECENT_ACTIVITY } from '@/constants/dummyData';
import { staggerContainer, staggerItem } from '@/animations/variants';

const RecentActivity = () => (
  <div className="card p-5">
    <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg mb-5">Recent Activity</h3>
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-3"
    >
      {RECENT_ACTIVITY.map((activity) => (
        <motion.div
          key={activity.id}
          variants={staggerItem}
          className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-surface-dark-hover transition-colors"
        >
          <span className="text-2xl flex-shrink-0">{activity.icon}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{activity.message}</p>
            <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
          </div>
          <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${
            activity.type === 'order' ? 'bg-primary-500' :
            activity.type === 'review' ? 'bg-amber-500' :
            activity.type === 'sale' ? 'bg-green-500' :
            activity.type === 'stock' ? 'bg-red-500' :
            'bg-blue-500'
          }`} />
        </motion.div>
      ))}
    </motion.div>
  </div>
);

export default RecentActivity;
