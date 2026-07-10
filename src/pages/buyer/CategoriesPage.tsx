import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import { DUMMY_CATEGORIES, DUMMY_PRODUCTS, Product } from '@/constants/dummyData';
import ProductCard from '@/components/buyer/ProductCard';
import { staggerContainer, staggerItem } from '@/animations/variants';

const CategoriesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const catParam = searchParams.get('cat') || '';
  const [selectedCat, setSelectedCat] = useState(catParam);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (selectedCat) {
      setProducts(DUMMY_PRODUCTS.filter(p => p.category.toLowerCase() === selectedCat.toLowerCase()));
    } else {
      setProducts([]);
    }
  }, [selectedCat]);

  const filteredCats = search ? DUMMY_CATEGORIES.filter(c => c.name.toLowerCase().includes(search.toLowerCase())) : DUMMY_CATEGORIES;

  return (
    <div className="container-custom py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-display font-black gradient-text mb-3">Browse Categories</h1>
        <p className="text-gray-500 dark:text-gray-400">Discover products across {DUMMY_CATEGORIES.length} categories</p>
        <div className="relative mt-6 max-w-md mx-auto">
          <FiSearch size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search categories..."
            className="input-field pl-12 text-base" />
        </div>
      </div>

      {/* Categories Grid */}
      <motion.div variants={staggerContainer} initial="hidden" animate="visible"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mb-12">
        {filteredCats.map(cat => (
          <motion.div key={cat.id} variants={staggerItem}
            whileHover={{ y: -6, scale: 1.04 }} transition={{ duration: 0.25 }}
            onClick={() => setSelectedCat(selectedCat === cat.name ? '' : cat.name)}
            className={`card cursor-pointer overflow-hidden text-center transition-all duration-200 ${selectedCat === cat.name ? 'ring-2 ring-primary-500 shadow-glow' : ''}`}>
            <div className="relative h-28 overflow-hidden">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-2xl">{cat.icon}</div>
            </div>
            <div className="p-3">
              <p className={`font-semibold text-sm ${selectedCat === cat.name ? 'text-primary-500' : 'text-gray-900 dark:text-white'}`}>{cat.name}</p>
              <p className="text-xs text-gray-400">{cat.productCount.toLocaleString()} items</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Selected Category Products */}
      {selectedCat && products.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white">
              {selectedCat} <span className="text-gray-400 font-normal text-lg">({products.length} products)</span>
            </h2>
            <button onClick={() => setSelectedCat('')} className="btn-ghost text-sm">Clear</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}

      {selectedCat && products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-5xl mb-3">🏷️</p>
          <p className="font-semibold text-gray-900 dark:text-white">No products in {selectedCat} yet</p>
        </div>
      )}
    </div>
  );
};

export default CategoriesPage;
