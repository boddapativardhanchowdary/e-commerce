import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiArrowLeft, FiCheckCircle, FiSend } from 'react-icons/fi';
import { ROUTES } from '@/constants/routes';
import toast from 'react-hot-toast';
import { scaleIn } from '@/animations/variants';

interface ForgotForm { email: string; }

const ForgotPasswordPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, getValues } = useForm<ForgotForm>();

  const onSubmit = async (_data: ForgotForm) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    toast.success('Password reset email sent!');
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div key="form" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiMail size={28} className="text-primary-400" />
              </div>
              <h1 className="text-3xl font-display font-black text-white mb-2">Reset Password</h1>
              <p className="text-gray-400 text-sm">Enter your email and we'll send a reset link</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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

              <motion.button
                type="submit" disabled={loading}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full btn-primary py-3.5 gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><FiSend size={16} /> Send Reset Link</>
                )}
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.div key="success" variants={scaleIn} initial="hidden" animate="visible" className="text-center py-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <FiCheckCircle size={40} className="text-green-400" />
            </motion.div>
            <h2 className="text-2xl font-display font-bold text-white mb-3">Email Sent!</h2>
            <p className="text-gray-400 text-sm mb-2">
              We sent a reset link to:
            </p>
            <p className="text-primary-300 font-semibold mb-8">{getValues('email')}</p>
            <p className="text-gray-500 text-xs mb-6">Check your spam folder if you don't see it.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center mt-4">
        <Link to={ROUTES.LOGIN} className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-primary-400 transition-colors">
          <FiArrowLeft size={14} /> Back to Login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
