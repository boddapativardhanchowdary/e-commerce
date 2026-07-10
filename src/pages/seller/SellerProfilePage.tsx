import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiEdit2, FiSave, FiStar } from 'react-icons/fi';
import { useAppSelector, useAppDispatch } from '@/hooks/useStore';
import { selectUser, updateUser } from '@/store/authSlice';
import toast from 'react-hot-toast';

type StoreFormData = { name: string; storeName: string; storeDescription: string; };

const SellerProfilePage = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const [editing, setEditing] = useState(false);
  const { register, handleSubmit } = useForm<StoreFormData>({ defaultValues: { name: user?.name ?? '', storeName: 'ShopVerse Store', storeDescription: 'Your one-stop shop for quality products.' } });

  const onSubmit = (data: StoreFormData) => {
    dispatch(updateUser({ name: data.name }));
    setEditing(false);
    toast.success('Store profile updated! ✨');
  };

  if (!user) return null;

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white">Seller Profile</h1>

      {/* Store Banner */}
      <div className="relative">
        <div className="h-40 bg-gradient-to-r from-primary-600 via-indigo-600 to-purple-600 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        </div>
        <div className="absolute -bottom-10 left-6 flex items-end gap-4">
          <div className="relative">
            <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white dark:ring-surface-dark shadow-premium" />
            <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-primary-600 transition-colors">
              <FiEdit2 size={13} />
            </button>
          </div>
        </div>
        <div className="absolute bottom-4 right-4">
          <button onClick={() => setEditing(!editing)} className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl text-sm font-semibold hover:bg-white/30 transition-colors">
            <FiEdit2 size={14} /> {editing ? 'Cancel' : 'Edit Store'}
          </button>
        </div>
      </div>

      {/* Store Info */}
      <div className="pt-10 px-2">
        <h2 className="text-2xl font-display font-black text-gray-900 dark:text-white">{user.name}'s Store</h2>
        <div className="flex items-center gap-3 mt-1">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => <FiStar key={i} size={14} className="text-amber-400 fill-current" />)}
            <span className="text-sm text-gray-500 ml-1">4.9 seller rating</span>
          </div>
          <span className="badge-success">Verified Seller</span>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Member since Jan 2024 · 48 products listed · 1,247 sales</p>
      </div>

      {/* Edit Form */}
      <div className="card p-6">
        <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-5">Store Information</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Display Name</label>
            <input {...register('name')} disabled={!editing} className={`input-field ${!editing ? 'opacity-60 cursor-not-allowed' : ''}`} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Store Name</label>
            <input {...register('storeName')} disabled={!editing} className={`input-field ${!editing ? 'opacity-60 cursor-not-allowed' : ''}`} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Store Description</label>
            <textarea {...register('storeDescription')} rows={3} disabled={!editing} className={`input-field resize-none ${!editing ? 'opacity-60 cursor-not-allowed' : ''}`} />
          </div>
          {editing && (
            <motion.button type="submit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} whileTap={{ scale: 0.97 }} className="btn-primary gap-2">
              <FiSave size={16} /> Save Store
            </motion.button>
          )}
        </form>
      </div>
    </div>
  );
};

export default SellerProfilePage;
