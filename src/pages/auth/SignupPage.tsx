import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi';
import { ROUTES } from '@/constants/routes';
import toast from 'react-hot-toast';

interface SignupForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

const getPasswordStrength = (password: string) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
};

const SignupPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [watchedPassword, setWatchedPassword] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm<SignupForm>();

  const onSubmit = async (_data: SignupForm) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    toast.success('Account created! Please sign in 🎉');
    navigate(ROUTES.LOGIN);
    setLoading(false);
  };

  const strength = getPasswordStrength(watchedPassword);
  const strengthColors = ['bg-red-500', 'bg-red-400', 'bg-yellow-400', 'bg-green-400', 'bg-green-500'];
  const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  return (
    <div>
      <div className="text-center mb-7">
        <h1 className="text-3xl font-display font-black text-white mb-2">Create Account</h1>
        <p className="text-gray-400 text-sm">Join millions of shoppers on ShopVerse</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Full Name</label>
          <div className="relative">
            <FiUser size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              {...register('name', { required: 'Name is required' })}
              placeholder="Alex Johnson"
              className="input-field pl-10 bg-white/10 border-white/20 text-white placeholder-gray-500"
            />
          </div>
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
        </div>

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
              className="input-field pl-10 bg-white/10 border-white/20 text-white placeholder-gray-500"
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
                minLength: { value: 8, message: 'Minimum 8 characters' },
                onChange: (e) => setWatchedPassword(e.target.value),
              })}
              type={showPassword ? 'text' : 'password'}
              placeholder="Min 8 characters"
              className="input-field pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder-gray-500"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200">
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>
          {watchedPassword && (
            <div className="mt-2">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= strength ? strengthColors[strength] : 'bg-gray-700'}`} />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">{strengthLabels[strength]}</p>
            </div>
          )}
          {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Confirm Password</label>
          <div className="relative">
            <FiLock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (val) => val === watch('password') || 'Passwords do not match',
              })}
              type="password"
              placeholder="Repeat password"
              className="input-field pl-10 bg-white/10 border-white/20 text-white placeholder-gray-500"
            />
          </div>
          {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
        </div>

        {/* Terms */}
        <label className="flex items-start gap-2 cursor-pointer">
          <input {...register('terms', { required: 'Please accept terms' })}
            type="checkbox" className="w-4 h-4 accent-primary-500 rounded mt-0.5" />
          <span className="text-sm text-gray-300">
            I agree to the{' '}
            <span className="text-primary-400 hover:underline cursor-pointer">Terms of Service</span>
            {' '}and{' '}
            <span className="text-primary-400 hover:underline cursor-pointer">Privacy Policy</span>
          </span>
        </label>
        {errors.terms && <p className="text-red-400 text-xs -mt-2">{errors.terms.message}</p>}

        {/* Submit */}
        <motion.button
          type="submit" disabled={loading}
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          className="w-full btn-primary py-3.5 text-base gap-2"
        >
          {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Create Account <FiArrowRight size={18} /></>}
        </motion.button>
      </form>

      <p className="text-center text-sm text-gray-400 mt-5">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="text-primary-400 font-semibold hover:text-primary-300 transition-colors">Sign in</Link>
      </p>
    </div>
  );
};

export default SignupPage;
