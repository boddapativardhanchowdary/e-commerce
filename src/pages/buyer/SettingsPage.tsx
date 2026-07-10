import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiBell, FiLock, FiMoon, FiSun, FiToggleLeft, FiToggleRight, FiSave } from 'react-icons/fi';
import { useTheme } from '@/context/ThemeContext';
import toast from 'react-hot-toast';

const SETTINGS_TABS = [
  { id: 'account', label: 'Account', icon: FiUser },
  { id: 'notifications', label: 'Notifications', icon: FiBell },
  { id: 'appearance', label: 'Appearance', icon: FiMoon },
  { id: 'security', label: 'Security', icon: FiLock },
];

const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
  <button onClick={onChange} className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${value ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
    <motion.div animate={{ x: value ? 26 : 2 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow" />
  </button>
);

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('account');
  const [notifications, setNotifications] = useState({ email: true, sms: false, push: true, orders: true, promotions: false });

  const toggleNotif = (key: keyof typeof notifications) => setNotifications(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="container-custom py-8 max-w-4xl">
      <h1 className="section-title mb-8">Settings</h1>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Sidebar */}
        <aside className="sm:w-52 flex-shrink-0">
          <div className="card p-2 space-y-1">
            {SETTINGS_TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`sidebar-item w-full text-left ${activeTab === tab.id ? 'active' : ''}`}>
                <tab.icon size={17} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card p-6">
              {activeTab === 'account' && (
                <div>
                  <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5">Account Settings</h2>
                  <div className="space-y-4">
                    {['Full Name', 'Email Address', 'Phone Number'].map(f => (
                      <div key={f}>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{f}</label>
                        <input className="input-field" placeholder={`Your ${f.toLowerCase()}`} />
                      </div>
                    ))}
                    <motion.button whileTap={{ scale: 0.97 }} onClick={() => toast.success('Settings saved!')} className="btn-primary gap-2">
                      <FiSave size={16} /> Save Changes
                    </motion.button>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5">Notification Preferences</h2>
                  <div className="space-y-4">
                    {[
                      { key: 'email' as const, label: 'Email Notifications', desc: 'Receive updates via email' },
                      { key: 'sms' as const, label: 'SMS Notifications', desc: 'Get order alerts via SMS' },
                      { key: 'push' as const, label: 'Push Notifications', desc: 'Browser push notifications' },
                      { key: 'orders' as const, label: 'Order Updates', desc: 'Shipping & delivery status' },
                      { key: 'promotions' as const, label: 'Promotions & Deals', desc: 'Discounts and special offers' },
                    ].map(item => (
                      <div key={item.key} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-surface-dark-hover transition-colors">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white text-sm">{item.label}</p>
                          <p className="text-xs text-gray-400">{item.desc}</p>
                        </div>
                        <Toggle value={notifications[item.key]} onChange={() => toggleNotif(item.key)} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'appearance' && (
                <div>
                  <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5">Appearance</h2>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <button onClick={() => theme === 'dark' && toggleTheme()}
                      className={`p-5 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${theme === 'light' ? 'border-primary-500 shadow-glow' : 'border-gray-200 dark:border-surface-dark-border'}`}>
                      <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center"><FiSun size={22} className="text-yellow-500" /></div>
                      <span className="font-semibold text-sm text-gray-900 dark:text-white">Light Mode</span>
                    </button>
                    <button onClick={() => theme === 'light' && toggleTheme()}
                      className={`p-5 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${theme === 'dark' ? 'border-primary-500 shadow-glow' : 'border-gray-200 dark:border-surface-dark-border'}`}>
                      <div className="w-10 h-10 bg-primary-950/30 rounded-xl flex items-center justify-center"><FiMoon size={22} className="text-primary-400" /></div>
                      <span className="font-semibold text-sm text-gray-900 dark:text-white">Dark Mode</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5">Security</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
                      <input type="password" className="input-field" placeholder="••••••••" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
                      <input type="password" className="input-field" placeholder="Min 8 characters" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm New Password</label>
                      <input type="password" className="input-field" placeholder="Repeat new password" />
                    </div>
                    <motion.button whileTap={{ scale: 0.97 }} onClick={() => toast.success('Password updated!')} className="btn-primary gap-2">
                      <FiLock size={15} /> Update Password
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
