import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiUpload, FiX } from 'react-icons/fi';
import { DUMMY_PRODUCTS, DUMMY_CATEGORIES, Product } from '@/constants/dummyData';
import toast from 'react-hot-toast';

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    const found = DUMMY_PRODUCTS.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setImages(found.images);
      reset({ name: found.name, description: found.description, category: found.category, brand: found.brand, price: found.price, originalPrice: found.originalPrice, stock: found.stock, condition: found.condition, tags: found.tags.join(', ') });
    }
  }, [id]);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).slice(0, 5 - images.length).forEach(file => {
      const reader = new FileReader();
      reader.onload = e => setImages(prev => [...prev, e.target?.result as string]);
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    toast.success('Product updated successfully! ✨');
    navigate('/seller/products');
    setLoading(false);
  };

  if (!product) return <div className="py-20 text-center text-gray-400">Product not found</div>;

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white">Edit Product</h1>
        <p className="text-gray-400 text-sm mt-1">Update your product listing</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Images */}
        <div className="card p-6">
          <h2 className="font-bold text-gray-900 dark:text-white mb-4">Product Images</h2>
          <div className="flex gap-3 flex-wrap mb-4">
            {images.map((img, i) => (
              <div key={i} className="relative group">
                <img src={img} alt={`img-${i}`} className="w-20 h-20 object-cover rounded-xl" />
                {i === 0 && <span className="absolute -top-1.5 -right-1.5 badge bg-primary-500 text-white text-[9px]">Main</span>}
                <button type="button" onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}
                  className="absolute inset-0 bg-black/50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <FiX size={18} className="text-white" />
                </button>
              </div>
            ))}
            {images.length < 5 && (
              <button type="button" onClick={() => fileInputRef.current?.click()}
                className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 dark:border-surface-dark-border flex items-center justify-center text-gray-400 hover:border-primary-400 transition-colors">
                <FiUpload size={20} />
              </button>
            )}
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" multiple hidden onChange={e => handleFiles(e.target.files)} />
        </div>

        {/* Fields */}
        <div className="card p-6 space-y-4">
          <h2 className="font-bold text-gray-900 dark:text-white">Product Details</h2>
          <div><label className="label-field">Product Name</label><input {...register('name')} className="input-field" /></div>
          <div><label className="label-field">Description</label><textarea {...register('description')} rows={4} className="input-field resize-none" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label-field">Category</label>
              <select {...register('category')} className="input-field">
                {DUMMY_CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div><label className="label-field">Brand</label><input {...register('brand')} className="input-field" /></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div><label className="label-field">Price ($)</label><input {...register('price')} type="number" className="input-field" /></div>
            <div><label className="label-field">Original ($)</label><input {...register('originalPrice')} type="number" className="input-field" /></div>
            <div><label className="label-field">Stock</label><input {...register('stock')} type="number" className="input-field" /></div>
          </div>
          <div>
            <label className="label-field">Condition</label>
            <div className="flex gap-4 mt-2">
              {['new', 'used', 'refurbished'].map(c => (
                <label key={c} className="flex items-center gap-2 cursor-pointer">
                  <input {...register('condition')} type="radio" value={c} className="accent-primary-500" />
                  <span className="text-sm capitalize text-gray-700 dark:text-gray-300">{c}</span>
                </label>
              ))}
            </div>
          </div>
          <div><label className="label-field">Tags</label><input {...register('tags')} className="input-field" placeholder="comma separated" /></div>
        </div>

        <div className="flex gap-4">
          <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="btn-primary px-8 py-3.5 gap-2">
            {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : '💾 Save Changes'}
          </motion.button>
          <button type="button" onClick={() => navigate('/seller/products')} className="btn-secondary px-8 py-3.5">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default EditProductPage;
