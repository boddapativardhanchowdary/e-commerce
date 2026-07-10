import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGrid, FiList, FiSliders, FiX } from 'react-icons/fi';
import ProductCard from '@/components/buyer/ProductCard';
import FilterSidebar, { FilterState } from '@/components/common/FilterSidebar';
import SkeletonLoader from '@/components/common/SkeletonLoader';
import Pagination from '@/components/common/Pagination';
import EmptyState from '@/components/common/EmptyState';
import Breadcrumb from '@/components/common/Breadcrumb';
import Modal from '@/components/common/Modal';
import { DUMMY_PRODUCTS, Product } from '@/constants/dummyData';
import { staggerContainer, staggerItem } from '@/animations/variants';
import { useAppDispatch } from '@/hooks/useStore';
import { addToCart } from '@/store/cartSlice';
import toast from 'react-hot-toast';

const ITEMS_PER_PAGE = 9;

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const [gridView, setGridView] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeFilters, setActiveFilters] = useState<FilterState>({ categories: [], conditions: [], priceMin: '', priceMax: '', minRating: 0 });

  const search = searchParams.get('search') || '';
  const cat = searchParams.get('cat') || '';
  const condition = searchParams.get('condition') || '';

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      let filtered = [...DUMMY_PRODUCTS];
      if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
      if (cat) filtered = filtered.filter(p => p.category.toLowerCase().includes(cat.toLowerCase()));
      if (condition) filtered = filtered.filter(p => p.condition === condition);
      const cats = activeFilters.categories || [];
      const conds = activeFilters.conditions || [];
      if (cats.length > 0) filtered = filtered.filter(p => cats.includes(p.category));
      if (conds.length > 0) filtered = filtered.filter(p => conds.some(c => c.toLowerCase() === p.condition.toLowerCase()));
      const minP = activeFilters.priceMin ? Number(activeFilters.priceMin) : 0;
      const maxP = activeFilters.priceMax ? Number(activeFilters.priceMax) : Infinity;
      filtered = filtered.filter(p => p.price >= minP && p.price <= maxP);
      filtered.sort((a, b) => b.rating - a.rating);
      setProducts(filtered);
      setPage(1);
      setLoading(false);
    }, 600);
  }, [search, cat, condition, activeFilters]);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const paginated = products.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <div className="container-custom py-8">
      <div className="mb-6">
        <Breadcrumb items={[{ label: 'Products' }]} />
        <div className="flex items-center justify-between mt-4">
          <div>
            <h1 className="section-title">All Products</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              {loading ? 'Loading...' : `${products.length} products found`}
              {search && ` for "${search}"`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setFilterOpen(!filterOpen)} className="lg:hidden btn-secondary gap-2 py-2 px-4 text-sm">
              <FiSliders size={16} /> Filters
            </button>
            <button onClick={() => setGridView(true)} className={`btn-icon ${gridView ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-500' : 'text-gray-500'}`}>
              <FiGrid size={18} />
            </button>
            <button onClick={() => setGridView(false)} className={`btn-icon ${!gridView ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-500' : 'text-gray-500'}`}>
              <FiList size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile filter overlay */}
      {filterOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setFilterOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-surface-dark-card overflow-y-auto p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 dark:text-white">Filters</h3>
              <button onClick={() => setFilterOpen(false)} className="btn-icon"><FiX size={20} /></button>
            </div>
            <FilterSidebar onFilterChange={(f) => { setActiveFilters(f); setFilterOpen(false); }} />
          </div>
        </div>
      )}

      <div className="flex gap-6">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <FilterSidebar onFilterChange={setActiveFilters} />
        </aside>

        {/* Products grid */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <SkeletonLoader count={9} />
          ) : paginated.length === 0 ? (
            <EmptyState icon="🔍" title="No products found" description="Try adjusting your search or filters." actionLabel="Clear Filters" onAction={() => navigate('/buyer/products')} />
          ) : (
            <>
              <motion.div
                variants={staggerContainer} initial="hidden" animate="visible"
                className={gridView
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                  : 'flex flex-col gap-4'}
              >
                {paginated.map((product) => (
                  <motion.div key={product.id} variants={staggerItem}>
                    <ProductCard product={product} onQuickView={setQuickViewProduct} />
                  </motion.div>
                ))}
              </motion.div>
              {totalPages > 1 && (
                <div className="mt-10">
                  <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      <Modal isOpen={!!quickViewProduct} onClose={() => setQuickViewProduct(null)} size="lg">
        {quickViewProduct && (
          <div className="flex flex-col sm:flex-row gap-6">
            <img src={quickViewProduct.images[0]} alt={quickViewProduct.name} className="w-full sm:w-64 h-64 object-cover rounded-2xl flex-shrink-0" />
            <div className="flex-1">
              <span className="text-xs font-semibold text-primary-500 uppercase">{quickViewProduct.brand}</span>
              <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mt-1 mb-2">{quickViewProduct.name}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-3">{quickViewProduct.description}</p>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl font-black text-gray-900 dark:text-white">${quickViewProduct.price}</span>
                {quickViewProduct.originalPrice > quickViewProduct.price && (
                  <span className="text-gray-400 line-through">${quickViewProduct.originalPrice}</span>
                )}
              </div>
              <div className="flex gap-3">
                <motion.button whileTap={{ scale: 0.95 }} onClick={() => { dispatch(addToCart(quickViewProduct)); toast.success('Added to cart!'); setQuickViewProduct(null); }}
                  className="btn-primary flex-1">Add to Cart</motion.button>
                <motion.button whileTap={{ scale: 0.95 }} onClick={() => { navigate(`/buyer/products/${quickViewProduct.id}`); setQuickViewProduct(null); }}
                  className="btn-secondary px-4">View Details</motion.button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ProductsPage;
