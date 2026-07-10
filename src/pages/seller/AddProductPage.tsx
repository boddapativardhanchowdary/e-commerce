import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUpload, FiX, FiImage, FiDollarSign, FiPackage } from 'react-icons/fi';
import { DUMMY_CATEGORIES } from '@/constants/dummyData';
import toast from 'react-hot-toast';

interface ProductForm {
  name: string; description: string; category: string; brand: string;
  price: string; originalPrice: string; stock: string; condition: string; tags: string;
}

const AddProductPage = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<ProductForm>({ defaultValues: { condition: 'new' } });
  const price = parseFloat(watch('price') || '0');
  const originalPrice = parseFloat(watch('originalPrice') || '0');
  const discount = originalPrice > price && originalPrice > 0 ? Math.round((1 - price / originalPrice) * 100) : 0;

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).slice(0, 5 - images.length).forEach(file => {
      const reader = new FileReader();
      reader.onload = e => setImages(prev => [...prev, e.target?.result as string]);
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = async (_data: ProductForm) => {
    if (images.length === 0) { toast.error('Please add at least one image'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    toast.success('Product listed successfully! 🎉');
    navigate('/seller/products');
    setLoading(false);
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white">Add New Product</h1>
          <p className="text-gray-400 text-sm mt-1">Fill in the details to list your product</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Image Upload */}
        <div className="card p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><FiImage className="text-primary-500" /> Product Images</h2>

          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 ${dragging ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/20' : 'border-gray-300 dark:border-surface-dark-border hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-surface-dark-hover'}`}
          >
            <FiUpload size={32} className="mx-auto text-gray-400 mb-3" />
            <p className="font-semibold text-gray-700 dark:text-gray-300">Drag & drop images here</p>
            <p className="text-xs text-gray-400 mt-1">or click to browse — up to 5 images (PNG, JPG, WEBP)</p>
            <input ref={fileInputRef} type="file" accept="image/*" multiple hidden onChange={e => handleFiles(e.target.files)} />
          </div>

          {images.length > 0 && (
            <div className="flex gap-3 mt-4 flex-wrap">
              {images.map((img, i) => (
                <div key={i} className="relative group">
                  <img src={img} alt={`Preview ${i + 1}`} className="w-20 h-20 object-cover rounded-xl" />
                  {i === 0 && <span className="absolute -top-1.5 -right-1.5 badge bg-primary-500 text-white text-[9px]">Main</span>}
                  <button type="button" onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}
                    className="absolute inset-0 bg-black/50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <FiX size={20} className="text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Basic Info */}
        <div className="card p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><FiPackage className="text-primary-500" /> Basic Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Name *</label>
              <input {...register('name', { required: 'Name is required' })} className="input-field" placeholder="e.g. Sony WH-1000XM5 Headphones" />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description *</label>
              <textarea {...register('description', { required: 'Description is required' })} rows={4} className="input-field resize-none" placeholder="Describe your product in detail..." />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category *</label>
                <select {...register('category', { required: 'Select a category' })} className="input-field">
                  <option value="">Select category...</option>
                  {DUMMY_CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Brand</label>
                <input {...register('brand')} className="input-field" placeholder="e.g. Sony, Nike, Apple" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Condition *</label>
              <div className="flex gap-3">
                {['new', 'used', 'refurbished'].map(c => (
                  <label key={c} className="flex items-center gap-2 cursor-pointer">
                    <input {...register('condition')} type="radio" value={c} className="accent-primary-500" />
                    <span className="text-sm font-medium capitalize text-gray-700 dark:text-gray-300">{c}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pricing & Stock */}
        <div className="card p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><FiDollarSign className="text-primary-500" /> Pricing & Inventory</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Selling Price *</label>
              <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
                <input {...register('price', { required: 'Price required' })} type="number" min="0" step="0.01" className="input-field pl-7" placeholder="99.99" /></div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Original Price</label>
              <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
                <input {...register('originalPrice')} type="number" min="0" step="0.01" className="input-field pl-7" placeholder="129.99" /></div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Stock Quantity *</label>
              <input {...register('stock', { required: 'Stock required' })} type="number" min="0" className="input-field" placeholder="50" />
            </div>
          </div>
          {discount > 0 && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 rounded-xl text-sm font-semibold">
              🏷️ {discount}% discount will be applied
            </div>
          )}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tags</label>
            <input {...register('tags')} className="input-field" placeholder="wireless, bluetooth, noise-cancelling (comma separated)" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary px-8 py-3.5 gap-2">
            {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : '🚀 List Product'}
          </motion.button>
          <button type="button" onClick={() => navigate('/seller/products')} className="btn-secondary px-8 py-3.5">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default AddProductPage;
