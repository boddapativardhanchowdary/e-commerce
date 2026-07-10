import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import { useAppDispatch } from '@/hooks/useStore';
import { loginSuccess } from '@/store/authSlice';
import { DUMMY_BUYER } from '@/constants/dummyData';
import { ROUTES } from '@/constants/routes';
import toast from 'react-hot-toast';

interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    dispatch(loginSuccess({ user: DUMMY_BUYER, token: 'demo-token', role: 'buyer' }));
    toast.success('Welcome back! 🎉');
    navigate(ROUTES.BUYER_HOME);
    setLoading(false);
    void data;
  };

  return (
    <div>
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-black text-white mb-2">Welcome Back</h1>
        <p className="text-gray-400 text-sm">Sign in to your ShopVerse account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Email Address</label>
          <div className="relative">
            <FiMail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
              })}
              type="email"
              placeholder="you@example.com"
              className="input-field pl-10 bg-white/10 border-white/20 text-white placeholder-gray-500 focus:ring-primary-400"
            />
          </div>
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
          <div className="relative">
            <FiLock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Minimum 6 characters' },
              })}
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="input-field pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder-gray-500 focus:ring-primary-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition-colors"
            >
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>
          {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
        </div>

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              {...register('rememberMe')}
              type="checkbox"
              className="w-4 h-4 accent-primary-500 rounded"
            />
            <span className="text-sm text-gray-300">Remember me</span>
          </label>
          <Link to={ROUTES.FORGOT_PASSWORD} className="text-sm text-primary-400 hover:text-primary-300 transition-colors">
            Forgot password?
          </Link>
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full btn-primary py-3.5 text-base gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>Sign In <FiArrowRight size={18} /></>
          )}
        </motion.button>

        {/* Demo note */}
        <p className="text-center text-xs text-gray-500">
          Demo: any email & password works
        </p>
      </form>

      {/* Sign up link */}
      <p className="text-center text-sm text-gray-400 mt-6">
        Don't have an account?{' '}
        <Link to={ROUTES.SIGNUP} className="text-primary-400 font-semibold hover:text-primary-300 transition-colors">
          Create one free
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
