import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPlusCircle, FiGrid, FiList } from 'react-icons/fi';
import { DUMMY_PRODUCTS, Product } from '@/constants/dummyData';
import ProductTable from '@/components/seller/ProductTable';
import ProductCard from '@/components/buyer/ProductCard';
import { staggerContainer, staggerItem } from '@/animations/variants';

const MyProductsPage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>(DUMMY_PRODUCTS);
  const [gridView, setGridView] = useState(false);

  const active = products.filter(p => p.stock > 0).length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  const handleDelete = (p: Product) => setProducts(prev => prev.filter(x => x.id !== p.id));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-display font-black text-gray-900 dark:text-white">My Products</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your product listings</p>
        </div>
        <Link to="/seller/products/add" className="btn-primary gap-2 self-start">
          <FiPlusCircle size={18} /> Add New Product
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Products', value: products.length, color: 'text-primary-500' },
          { label: 'Active', value: active, color: 'text-green-500' },
          { label: 'Out of Stock', value: outOfStock, color: 'text-red-500' },
        ].map(stat => (
          <div key={stat.label} className="card p-4 text-center">
            <p className={`text-3xl font-display font-black ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* View toggle + table/grid */}
      <div>
        <div className="flex items-center justify-end gap-2 mb-4">
          <button onClick={() => setGridView(false)} className={`btn-icon ${!gridView ? 'bg-primary-100 dark:bg-primary-950/40 text-primary-500' : 'text-gray-500'}`}><FiList size={18} /></button>
          <button onClick={() => setGridView(true)} className={`btn-icon ${gridView ? 'bg-primary-100 dark:bg-primary-950/40 text-primary-500' : 'text-gray-500'}`}><FiGrid size={18} /></button>
        </div>

        {gridView ? (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map(p => (
              <motion.div key={p.id} variants={staggerItem}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <ProductTable products={products} onDelete={handleDelete} onEdit={p => navigate(`/seller/products/edit/${p.id}`)} onView={p => navigate(`/buyer/products/${p.id}`)} />
        )}
      </div>
    </div>
  );
};

export default MyProductsPage;
