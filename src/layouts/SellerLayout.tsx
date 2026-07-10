import { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGrid, FiPackage, FiPlusCircle, FiBarChart2, FiMessageSquare,
  FiSettings, FiUser, FiShoppingBag, FiMenu, FiX, FiLogOut,
  FiSun, FiMoon, FiChevronRight,
} from 'react-icons/fi';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { logout, selectUser } from '@/store/authSlice';
import { useTheme } from '@/context/ThemeContext';
import { ROUTES } from '@/constants/routes';
import toast from 'react-hot-toast';
import { pageVariants } from '@/animations/variants';

const NAV_ITEMS = [
  { icon: FiGrid, label: 'Dashboard', to: ROUTES.SELLER_DASHBOARD },
  { icon: FiPlusCircle, label: 'Add Product', to: ROUTES.SELLER_ADD_PRODUCT },
  { icon: FiPackage, label: 'My Products', to: ROUTES.SELLER_MY_PRODUCTS },
  { icon: FiShoppingBag, label: 'Orders', to: ROUTES.SELLER_ORDERS },
  { icon: FiBarChart2, label: 'Analytics', to: ROUTES.SELLER_ANALYTICS },
  { icon: FiMessageSquare, label: 'Messages', to: ROUTES.SELLER_MESSAGES },
  { icon: FiUser, label: 'Profile', to: ROUTES.SELLER_PROFILE },
  { icon: FiSettings, label: 'Settings', to: ROUTES.SELLER_SETTINGS },
];

const SellerLayout = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAppSelector(selectUser);
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate(ROUTES.LANDING);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
            <FiShoppingBag className="text-white" size={18} />
          </div>
          <div>
            <p className="font-display font-black text-white leading-none">ShopVerse</p>
            <p className="text-xs text-gray-400 mt-0.5">Seller Hub</p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-white/10">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-9 h-9 rounded-full object-cover ring-2 ring-primary-500"
          />
          <div className="overflow-hidden">
            <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-gray-400 text-xs truncate">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === ROUTES.SELLER_DASHBOARD}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'active' : ''}`
            }
            onClick={() => setSidebarOpen(false)}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="p-4 border-t border-white/10 space-y-1">
        <button
          onClick={toggleTheme}
          className="sidebar-item w-full"
        >
          {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
          <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button
          onClick={handleLogout}
          className="sidebar-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
        >
          <FiLogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-surface-dark flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-surface-dark dark:bg-[#0a0a15] border-r border-white/10 fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-surface-dark border-r border-white/10 lg:hidden"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 btn-icon text-gray-400"
              >
                <FiX size={20} />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="h-16 bg-white dark:bg-surface-dark-card border-b border-gray-100 dark:border-surface-dark-border flex items-center px-4 sm:px-6 gap-4 sticky top-0 z-20">
          <button
            className="lg:hidden btn-icon text-gray-700 dark:text-gray-300"
            onClick={() => setSidebarOpen(true)}
          >
            <FiMenu size={22} />
          </button>

          {/* Page title breadcrumb */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-400">Seller Hub</span>
            <FiChevronRight size={14} className="text-gray-300" />
            <span className="text-gray-900 dark:text-white font-semibold capitalize">
              {NAV_ITEMS.find((n) => n.to === location.pathname)?.label || 'Dashboard'}
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggleTheme} className="btn-icon text-gray-700 dark:text-gray-300">
              {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-400"
            />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default SellerLayout;
