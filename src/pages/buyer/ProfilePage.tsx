import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiEdit2, FiSave, FiUser, FiMail, FiPhone, FiMapPin, FiShoppingBag, FiHeart, FiShoppingCart } from 'react-icons/fi';
import { useAppSelector, useAppDispatch } from '@/hooks/useStore';
import { selectUser, updateUser } from '@/store/authSlice';
import { selectCartCount } from '@/store/cartSlice';
import { selectWishlistCount } from '@/store/wishlistSlice';
import { formatDate } from '@/utils/helpers';
import toast from 'react-hot-toast';

type ProfileFormData = { name: string; email: string; phone: string; };

const ProfilePage = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const cartCount = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistCount);
  const [editing, setEditing] = useState(false);

  const { register, handleSubmit } = useForm<ProfileFormData>({ defaultValues: { name: user?.name ?? '', email: user?.email ?? '', phone: user?.phone ?? '' } });

  const onSubmit = (data: ProfileFormData) => {
    dispatch(updateUser(data));
    setEditing(false);
    toast.success('Profile updated! ✨');
  };

  if (!user) return null;

  const stats = [
    { icon: FiShoppingBag, label: 'Total Orders', value: '3', color: 'text-primary-500 bg-primary-50 dark:bg-primary-950/30' },
    { icon: FiHeart, label: 'Wishlist', value: wishlistCount.toString(), color: 'text-red-500 bg-red-50 dark:bg-red-950/30' },
    { icon: FiShoppingCart, label: 'In Cart', value: cartCount.toString(), color: 'text-green-500 bg-green-50 dark:bg-green-950/30' },
  ];

  return (
    <div className="container-custom py-8 max-w-4xl">
      {/* Cover */}
      <div className="relative h-40 bg-gradient-primary rounded-3xl mb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        {/* Avatar */}
        <div className="absolute -bottom-10 left-8">
          <div className="relative">
            <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white dark:ring-surface-dark shadow-premium" />
            <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-primary-600 transition-colors">
              <FiEdit2 size={13} />
            </button>
          </div>
        </div>
        <div className="absolute bottom-4 right-6">
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => setEditing(!editing)}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl text-sm font-semibold hover:bg-white/30 transition-colors">
            <FiEdit2 size={14} /> {editing ? 'Cancel' : 'Edit Profile'}
          </motion.button>
        </div>
      </div>

      {/* User name */}
      <div className="px-2 mb-8">
        <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white">{user.name}</h1>
        <p className="text-gray-400 text-sm mt-1">Member since {formatDate(user.joinedAt)}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map(stat => (
          <div key={stat.label} className="card p-4 text-center">
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-2`}>
              <stat.icon size={18} />
            </div>
            <p className="text-2xl font-display font-black text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Profile Form */}
      <div className="card p-6">
        <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-5">Personal Information</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
            {[
              { icon: FiUser, label: 'Full Name', name: 'name', type: 'text' },
              { icon: FiMail, label: 'Email Address', name: 'email', type: 'email' },
              { icon: FiPhone, label: 'Phone Number', name: 'phone', type: 'tel' },
            ].map(field => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{field.label}</label>
                <div className="relative">
                  <field.icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input {...register(field.name as 'name' | 'email' | 'phone')} type={field.type} disabled={!editing}
                    className={`input-field pl-10 ${!editing ? 'opacity-60 cursor-not-allowed' : ''}`} />
                </div>
              </div>
            ))}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Address</label>
              <div className="relative">
                <FiMapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input defaultValue={`${user.address.street}, ${user.address.city}, ${user.address.state}`} disabled={!editing}
                  className={`input-field pl-10 ${!editing ? 'opacity-60 cursor-not-allowed' : ''}`} />
              </div>
            </div>
          </div>
          {editing && (
            <motion.button type="submit" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary gap-2">
              <FiSave size={16} /> Save Changes
            </motion.button>
          )}
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
