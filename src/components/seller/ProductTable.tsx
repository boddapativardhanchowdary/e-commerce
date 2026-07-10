import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiEye, FiMoreVertical, FiSearch } from 'react-icons/fi';
import { HiStar } from 'react-icons/hi';
import { Product } from '@/constants/dummyData';
import { formatPrice, getConditionBadge } from '@/utils/helpers';
import toast from 'react-hot-toast';

interface ProductTableProps {
  products: Product[];
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  onView?: (product: Product) => void;
}

const ProductTable = ({ products, onEdit, onDelete, onView }: ProductTableProps) => {
  const [search, setSearch] = useState('');
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (product: Product) => {
    onDelete?.(product);
    toast.success(`${product.name.slice(0, 30)}... deleted`);
    setOpenMenu(null);
  };

  return (
    <div className="card overflow-hidden">
      {/* Table header */}
      <div className="p-4 border-b border-gray-100 dark:border-surface-dark-border flex items-center gap-3">
        <div className="relative flex-1">
          <FiSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="input-field pl-9 text-sm"
          />
        </div>
        <span className="text-sm text-gray-500">{filtered.length} products</span>
      </div>

      {/* Desktop table */}
      <div className="overflow-x-auto hidden md:block">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 dark:bg-surface-dark-hover">
              {['Product', 'Category', 'Price', 'Stock', 'Rating', 'Status', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-surface-dark-border">
            {filtered.map((product) => {
              const badge = getConditionBadge(product.condition);
              return (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50 dark:hover:bg-surface-dark-hover transition-colors"
                >
                  {/* Product */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white truncate max-w-[160px]">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-400">{product.brand}</p>
                      </div>
                    </div>
                  </td>
                  {/* Category */}
                  <td className="px-4 py-3">
                    <span className="badge-primary text-xs">{product.category}</span>
                  </td>
                  {/* Price */}
                  <td className="px-4 py-3">
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {formatPrice(product.price)}
                    </p>
                    {product.discount > 0 && (
                      <p className="text-xs text-red-400">-{product.discount}%</p>
                    )}
                  </td>
                  {/* Stock */}
                  <td className="px-4 py-3">
                    <span className={`text-sm font-semibold ${product.stock < 10 ? 'text-red-500' : 'text-green-500'}`}>
                      {product.stock}
                    </span>
                  </td>
                  {/* Rating */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <HiStar size={14} className="text-amber-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{product.rating}</span>
                    </div>
                  </td>
                  {/* Status */}
                  <td className="px-4 py-3">
                    <span className={badge.className}>{badge.label}</span>
                  </td>
                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onView?.(product)}
                        className="btn-icon text-gray-500 hover:text-primary-500"
                        title="View"
                      >
                        <FiEye size={15} />
                      </button>
                      <button
                        onClick={() => onEdit?.(product)}
                        className="btn-icon text-gray-500 hover:text-blue-500"
                        title="Edit"
                      >
                        <FiEdit2 size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(product)}
                        className="btn-icon text-gray-500 hover:text-red-500"
                        title="Delete"
                      >
                        <FiTrash2 size={15} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden divide-y divide-gray-100 dark:divide-surface-dark-border">
        {filtered.map((product) => {
          const badge = getConditionBadge(product.condition);
          return (
            <div key={product.id} className="p-4 flex items-center gap-3">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{product.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
                  <span className={badge.className}>{badge.label}</span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">Stock: {product.stock}</p>
              </div>
              <div className="relative" onClick={() => setOpenMenu(openMenu === product.id ? null : product.id)}>
                <button className="btn-icon text-gray-500">
                  <FiMoreVertical size={18} />
                </button>
                {openMenu === product.id && (
                  <div className="absolute right-0 top-full mt-1 w-36 bg-white dark:bg-surface-dark-card rounded-xl shadow-premium border border-gray-100 dark:border-surface-dark-border overflow-hidden z-10">
                    <button onClick={() => { onView?.(product); setOpenMenu(null); }} className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-surface-dark-hover w-full">
                      <FiEye size={14} /> View
                    </button>
                    <button onClick={() => { onEdit?.(product); setOpenMenu(null); }} className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-surface-dark-hover w-full">
                      <FiEdit2 size={14} /> Edit
                    </button>
                    <button onClick={() => handleDelete(product)} className="flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 w-full">
                      <FiTrash2 size={14} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-12 text-center text-gray-400 dark:text-gray-500">
          <p className="text-4xl mb-3">📦</p>
          <p className="font-semibold">No products found</p>
          <p className="text-sm">Try adjusting your search query</p>
        </div>
      )}
    </div>
  );
};

export default ProductTable;
