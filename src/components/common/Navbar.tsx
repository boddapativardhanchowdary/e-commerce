import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch, FiShoppingCart, FiHeart, FiBell, FiUser,
  FiMenu, FiX, FiSun, FiMoon, FiLogOut, FiSettings,
  FiPackage, FiChevronDown, FiShoppingBag, FiHome,
} from 'react-icons/fi';
import { useAppSelector, useAppDispatch } from '@/hooks/useStore';
import { selectCartCount } from '@/store/cartSlice';
import { selectWishlistCount } from '@/store/wishlistSlice';
import { selectUser, selectIsAuthenticated, logout } from '@/store/authSlice';
import { useTheme } from '@/context/ThemeContext';
import { ROUTES, NAV_CATEGORIES } from '@/constants/routes';
import toast from 'react-hot-toast';

const Navbar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const cartCount = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistCount);
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  // Click outside to close user menu
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate(ROUTES.LANDING);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`${ROUTES.BUYER_PRODUCTS}?search=${encodeURIComponent(searchValue)}`);
      setSearchOpen(false);
    }
  };

  const IconBadge = ({ count }: { count: number }) => count > 0 ? (
    <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
      {count > 99 ? '99+' : count}
    </span>
  ) : null;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'glass dark:glass-dark shadow-glass border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center gap-4 h-16 md:h-20">
          {/* Logo */}
          <Link to={isAuthenticated ? ROUTES.BUYER_HOME : ROUTES.LANDING} className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
              <FiShoppingBag className="text-white" size={18} />
            </div>
            <span className="font-display font-black text-xl gradient-text hidden sm:block">
              ShopVerse
            </span>
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-4">
            <div className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-2xl border transition-all duration-300 ${
              scrolled
                ? 'bg-white/10 dark:bg-white/5 border-white/20 backdrop-blur-sm'
                : 'bg-gray-100 dark:bg-surface-dark-hover border-gray-200 dark:border-surface-dark-border'
            }`}>
              <FiSearch size={16} className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search products, brands, categories..."
                className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
          </form>

          {/* Spacer for mobile */}
          <div className="flex-1 md:hidden" />

          {/* Right actions */}
          <div className="flex items-center gap-1">
            {/* Mobile search toggle */}
            <button
              className="btn-icon md:hidden text-gray-700 dark:text-gray-300"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <FiSearch size={20} />
            </button>

            {/* Theme toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="btn-icon text-gray-700 dark:text-gray-300"
            >
              {theme === 'dark' ? <FiSun size={19} /> : <FiMoon size={19} />}
            </motion.button>

            {/* Wishlist */}
            {isAuthenticated && (
              <Link to={ROUTES.BUYER_WISHLIST} className="relative btn-icon text-gray-700 dark:text-gray-300">
                <FiHeart size={20} />
                <IconBadge count={wishlistCount} />
              </Link>
            )}

            {/* Cart */}
            {isAuthenticated && (
              <Link to={ROUTES.BUYER_CART} className="relative btn-icon text-gray-700 dark:text-gray-300">
                <FiShoppingCart size={20} />
                <IconBadge count={cartCount} />
              </Link>
            )}

            {/* Notifications */}
            {isAuthenticated && (
              <button className="relative btn-icon text-gray-700 dark:text-gray-300 hidden sm:flex">
                <FiBell size={20} />
                <span className="absolute -top-1.5 -right-1.5 w-[9px] h-[9px] bg-red-500 rounded-full border-2 border-white dark:border-surface-dark" />
              </button>
            )}

            {/* User menu */}
            {isAuthenticated ? (
              <div ref={userMenuRef} className="relative hidden md:block">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-surface-dark-hover transition-colors"
                >
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-primary-400"
                  />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 max-w-[80px] truncate">
                    {user?.name?.split(' ')[0]}
                  </span>
                  <FiChevronDown size={14} className={`text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </motion.button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-surface-dark-card rounded-2xl shadow-premium border border-gray-100 dark:border-surface-dark-border overflow-hidden"
                    >
                      <div className="p-3 border-b border-gray-100 dark:border-surface-dark-border">
                        <p className="font-semibold text-gray-900 dark:text-white text-sm">{user?.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                      </div>
                      <div className="py-1">
                        {[
                          { icon: FiUser, label: 'My Profile', to: ROUTES.BUYER_PROFILE },
                          { icon: FiPackage, label: 'My Orders', to: ROUTES.BUYER_ORDERS },
                          { icon: FiSettings, label: 'Settings', to: ROUTES.BUYER_SETTINGS },
                        ].map((item) => (
                          <Link
                            key={item.label}
                            to={item.to}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-surface-dark-hover transition-colors"
                          >
                            <item.icon size={16} />
                            {item.label}
                          </Link>
                        ))}
                        <hr className="my-1 border-gray-100 dark:border-surface-dark-border" />
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 w-full transition-colors"
                        >
                          <FiLogOut size={16} />
                          Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to={ROUTES.LOGIN} className="btn-ghost py-2 px-4 text-sm">Login</Link>
                <Link to={ROUTES.SIGNUP} className="btn-primary py-2 px-4 text-sm">Sign Up</Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              className="btn-icon md:hidden text-gray-700 dark:text-gray-300"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Categories bar — desktop */}
        {isAuthenticated && (
          <div className="hidden md:flex items-center gap-6 pb-2 text-sm font-medium text-gray-600 dark:text-gray-400 overflow-x-auto no-scrollbar">
            <Link to={ROUTES.BUYER_HOME} className="flex items-center gap-1.5 hover:text-primary-500 transition-colors flex-shrink-0">
              <FiHome size={14} /> Home
            </Link>
            <div
              className="relative flex-shrink-0"
              onMouseEnter={() => setCatMenuOpen(true)}
              onMouseLeave={() => setCatMenuOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-primary-500 transition-colors">
                Categories <FiChevronDown size={12} />
              </button>
              <AnimatePresence>
                {catMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-surface-dark-card rounded-2xl shadow-premium border border-gray-100 dark:border-surface-dark-border overflow-hidden py-2 z-50"
                  >
                    {NAV_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.label}
                        to={cat.href}
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-surface-dark-hover hover:text-primary-500 transition-colors"
                      >
                        {cat.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {NAV_CATEGORIES.slice(0, 5).map((cat) => (
              <Link
                key={cat.label}
                to={cat.href}
                className="hover:text-primary-500 transition-colors flex-shrink-0"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Mobile search */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-white dark:bg-surface-dark-card px-4 py-3"
          >
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search products..."
                autoFocus
                className="input-field text-sm flex-1"
              />
              <button type="submit" className="btn-primary px-4 py-2">
                <FiSearch size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-surface-dark-card border-t border-gray-100 dark:border-surface-dark-border"
          >
            <div className="container-custom py-4 space-y-1">
              {isAuthenticated ? (
                <>
                  {/* User info */}
                  <div className="flex items-center gap-3 p-3 mb-3 rounded-xl bg-gray-50 dark:bg-surface-dark-hover">
                    <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-primary-400" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white text-sm">{user?.name}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                  </div>
                  {[
                    { icon: FiHome, label: 'Home', to: ROUTES.BUYER_HOME },
                    { icon: FiShoppingBag, label: 'Products', to: ROUTES.BUYER_PRODUCTS },
                    { icon: FiHeart, label: 'Wishlist', to: ROUTES.BUYER_WISHLIST, badge: wishlistCount },
                    { icon: FiShoppingCart, label: 'Cart', to: ROUTES.BUYER_CART, badge: cartCount },
                    { icon: FiPackage, label: 'My Orders', to: ROUTES.BUYER_ORDERS },
                    { icon: FiUser, label: 'Profile', to: ROUTES.BUYER_PROFILE },
                    { icon: FiSettings, label: 'Settings', to: ROUTES.BUYER_SETTINGS },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-surface-dark-hover transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon size={18} />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      {item.badge ? (
                        <span className="badge-danger">{item.badge}</span>
                      ) : null}
                    </Link>
                  ))}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 w-full transition-colors font-medium"
                  >
                    <FiLogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-3 py-2">
                  <Link to={ROUTES.LOGIN} className="btn-secondary w-full">Login</Link>
                  <Link to={ROUTES.SIGNUP} className="btn-primary w-full">Create Account</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
