import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppSelector } from '@/hooks/useStore';
import { selectIsAuthenticated, selectRole } from '@/store/authSlice';
import Loader from '@/components/common/Loader';
import ErrorPage from '@/components/common/ErrorPage';

// Layouts
import BuyerLayout from '@/layouts/BuyerLayout';
import SellerLayout from '@/layouts/SellerLayout';
import AuthLayout from '@/layouts/AuthLayout';

// Lazy-loaded pages for code splitting
const LandingPage = lazy(() => import('@/pages/Landing/LandingPage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const SignupPage = lazy(() => import('@/pages/auth/SignupPage'));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'));

// Buyer
const HomePage = lazy(() => import('@/pages/buyer/HomePage'));
const ProductsPage = lazy(() => import('@/pages/buyer/ProductsPage'));
const ProductDetailPage = lazy(() => import('@/pages/buyer/ProductDetailPage'));
const CategoriesPage = lazy(() => import('@/pages/buyer/CategoriesPage'));
const CartPage = lazy(() => import('@/pages/buyer/CartPage'));
const WishlistPage = lazy(() => import('@/pages/buyer/WishlistPage'));
const CheckoutPage = lazy(() => import('@/pages/buyer/CheckoutPage'));
const OrdersPage = lazy(() => import('@/pages/buyer/OrdersPage'));
const ProfilePage = lazy(() => import('@/pages/buyer/ProfilePage'));
const SettingsPage = lazy(() => import('@/pages/buyer/SettingsPage'));

// Seller
const DashboardPage = lazy(() => import('@/pages/seller/DashboardPage'));
const AddProductPage = lazy(() => import('@/pages/seller/AddProductPage'));
const MyProductsPage = lazy(() => import('@/pages/seller/MyProductsPage'));
const EditProductPage = lazy(() => import('@/pages/seller/EditProductPage'));
const SellerOrdersPage = lazy(() => import('@/pages/seller/SellerOrdersPage'));
const AnalyticsPage = lazy(() => import('@/pages/seller/AnalyticsPage'));
const MessagesPage = lazy(() => import('@/pages/seller/MessagesPage'));
const SellerProfilePage = lazy(() => import('@/pages/seller/SellerProfilePage'));
const SellerSettingsPage = lazy(() => import('@/pages/seller/SellerSettingsPage'));

// ============================================================
// PROTECTED ROUTE
// ============================================================

const ProtectedBuyerRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const role = useAppSelector(selectRole);
  if (!isAuthenticated) return <Navigate to="/auth/login" replace />;
  if (role === 'seller') return <Navigate to="/seller/dashboard" replace />;
  return <>{children}</>;
};

const ProtectedSellerRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const role = useAppSelector(selectRole);
  if (!isAuthenticated) return <Navigate to="/auth/login" replace />;
  if (role === 'buyer') return <Navigate to="/buyer/home" replace />;
  return <>{children}</>;
};

// ============================================================
// APP ROUTER
// ============================================================

const AppRouter = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth */}
        <Route element={<AuthLayout />}>
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/signup" element={<SignupPage />} />
          <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
        </Route>

        {/* Buyer */}
        <Route
          element={
            <ProtectedBuyerRoute>
              <BuyerLayout />
            </ProtectedBuyerRoute>
          }
        >
          <Route path="/buyer/home" element={<HomePage />} />
          <Route path="/buyer/products" element={<ProductsPage />} />
          <Route path="/buyer/products/:id" element={<ProductDetailPage />} />
          <Route path="/buyer/categories" element={<CategoriesPage />} />
          <Route path="/buyer/cart" element={<CartPage />} />
          <Route path="/buyer/wishlist" element={<WishlistPage />} />
          <Route path="/buyer/checkout" element={<CheckoutPage />} />
          <Route path="/buyer/orders" element={<OrdersPage />} />
          <Route path="/buyer/profile" element={<ProfilePage />} />
          <Route path="/buyer/settings" element={<SettingsPage />} />
        </Route>

        {/* Seller */}
        <Route
          element={
            <ProtectedSellerRoute>
              <SellerLayout />
            </ProtectedSellerRoute>
          }
        >
          <Route path="/seller/dashboard" element={<DashboardPage />} />
          <Route path="/seller/products/add" element={<AddProductPage />} />
          <Route path="/seller/products" element={<MyProductsPage />} />
          <Route path="/seller/products/edit/:id" element={<EditProductPage />} />
          <Route path="/seller/orders" element={<SellerOrdersPage />} />
          <Route path="/seller/analytics" element={<AnalyticsPage />} />
          <Route path="/seller/messages" element={<MessagesPage />} />
          <Route path="/seller/profile" element={<SellerProfilePage />} />
          <Route path="/seller/settings" element={<SellerSettingsPage />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<ErrorPage code={404} />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
