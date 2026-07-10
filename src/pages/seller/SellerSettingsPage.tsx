import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCreditCard, FiBell, FiShield, FiShoppingBag, FiSave } from 'react-icons/fi';
import toast from 'react-hot-toast';

const TABS = [
  { id: 'store', label: 'Store', icon: FiShoppingBag },
  { id: 'payment', label: 'Payment', icon: FiCreditCard },
  { id: 'notifications', label: 'Notifications', icon: FiBell },
  { id: 'security', label: 'Security', icon: FiShield },
];

const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
  <button onClick={onChange} className={`relative w-12 h-6 rounded-full transition-colors ${value ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
    <motion.div animate={{ x: value ? 26 : 2 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} className="absolute top-1 w-4 h-4 bg-white rounded-full shadow" />
  </button>
);

const SellerSettingsPage = () => {
  const [activeTab, setActiveTab] = useState('store');
  const [notifs, setNotifs] = useState({ newOrders: true, lowStock: true, reviews: false, payments: true, promotions: false });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white">Seller Settings</h1>

      <div className="flex flex-col sm:flex-row gap-6">
        <aside className="sm:w-52 flex-shrink-0">
          <div className="card p-2 space-y-1">
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`sidebar-item w-full text-left ${activeTab === tab.id ? 'active' : ''}`}>
                <tab.icon size={17} /><span>{tab.label}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card p-6">
              {activeTab === 'store' && (
                <div className="space-y-4">
                  <h2 className="font-bold text-xl text-gray-900 dark:text-white mb-5">Store Settings</h2>
                  {['Store Name', 'Store URL', 'Return Policy', 'Processing Time'].map(f => (
                    <div key={f}><label className="label-field">{f}</label><input className="input-field" placeholder={`Enter ${f.toLowerCase()}`} /></div>
                  ))}
                  <div>
                    <label className="label-field">Store Description</label>
                    <textarea rows={3} className="input-field resize-none" placeholder="Tell buyers about your store..." />
                  </div>
                  <motion.button whileTap={{ scale: 0.97 }} onClick={() => toast.success('Store settings saved!')} className="btn-primary gap-2">
                    <FiSave size={15} /> Save Store Settings
                  </motion.button>
                </div>
              )}

              {activeTab === 'payment' && (
                <div className="space-y-4">
                  <h2 className="font-bold text-xl text-gray-900 dark:text-white mb-5">Payment & Payouts</h2>
                  {['Account Holder Name', 'Bank Name', 'Account Number', 'Routing Number', 'PayPal Email'].map(f => (
                    <div key={f}><label className="label-field">{f}</label><input className="input-field" placeholder={`Enter ${f.toLowerCase()}`} /></div>
                  ))}
                  <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-xl text-sm text-amber-700 dark:text-amber-400">
                    ⚠️ Payouts are processed every Monday. Minimum payout is $10.
                  </div>
                  <motion.button whileTap={{ scale: 0.97 }} onClick={() => toast.success('Payment info saved!')} className="btn-primary gap-2">
                    <FiSave size={15} /> Save Payment Info
                  </motion.button>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="font-bold text-xl text-gray-900 dark:text-white mb-5">Notification Settings</h2>
                  <div className="space-y-4">
                    {[
                      { key: 'newOrders' as const, label: 'New Orders', desc: 'Alert when you receive a new order' },
                      { key: 'lowStock' as const, label: 'Low Stock Alerts', desc: 'Notify when products are running low' },
                      { key: 'reviews' as const, label: 'New Reviews', desc: 'When customers leave a review' },
                      { key: 'payments' as const, label: 'Payment Updates', desc: 'Payout and payment notifications' },
                      { key: 'promotions' as const, label: 'Platform Promotions', desc: 'ShopVerse campaigns and offers' },
                    ].map(item => (
                      <div key={item.key} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-surface-dark-hover transition-colors">
                        <div><p className="font-medium text-gray-900 dark:text-white text-sm">{item.label}</p><p className="text-xs text-gray-400">{item.desc}</p></div>
                        <Toggle value={notifs[item.key]} onChange={() => setNotifs(p => ({ ...p, [item.key]: !p[item.key] }))} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div className="space-y-4">
                  <h2 className="font-bold text-xl text-gray-900 dark:text-white mb-5">Account Security</h2>
                  {[{ label: 'Current Password', ph: '••••••••' }, { label: 'New Password', ph: 'Min 8 chars' }, { label: 'Confirm Password', ph: 'Repeat password' }].map(f => (
                    <div key={f.label}><label className="label-field">{f.label}</label><input type="password" className="input-field" placeholder={f.ph} /></div>
                  ))}
                  <motion.button whileTap={{ scale: 0.97 }} onClick={() => toast.success('Password updated!')} className="btn-primary gap-2">
                    <FiShield size={15} /> Update Password
                  </motion.button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SellerSettingsPage;
