import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Category } from '@/constants/dummyData';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard = ({ category }: CategoryCardProps) => (
  <motion.div
    whileHover={{ y: -6, scale: 1.03 }}
    transition={{ duration: 0.3 }}
    className="group cursor-pointer"
  >
    <Link to={`/buyer/categories?cat=${category.name.toLowerCase().replace(/ /g, '-')}`}>
      <div className="card overflow-hidden text-center">
        {/* Image */}
        <div className="relative overflow-hidden h-32">
          <motion.img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          <div
            className="absolute inset-0 opacity-60"
            style={{ background: `linear-gradient(to top, ${category.color}99, transparent)` }}
          />
          {/* Emoji icon */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-3xl">
            {category.icon}
          </div>
        </div>

        {/* Content */}
        <div className="p-3">
          <h3 className="font-display font-semibold text-gray-900 dark:text-white text-sm group-hover:text-primary-500 transition-colors">
            {category.name}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {category.productCount.toLocaleString()} products
          </p>
        </div>
      </div>
    </Link>
  </motion.div>
);

export default CategoryCard;
