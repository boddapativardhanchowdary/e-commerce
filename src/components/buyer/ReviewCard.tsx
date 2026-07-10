import { motion } from 'framer-motion';
import { HiStar, HiCheckCircle } from 'react-icons/hi';
import { FiThumbsUp } from 'react-icons/fi';
import { Review } from '@/constants/dummyData';
import { formatDateShort } from '@/utils/helpers';

interface ReviewCardProps {
  review: Review;
}

const ReviewCard = ({ review }: ReviewCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="card p-5"
  >
    {/* Header */}
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        <img
          src={review.userAvatar}
          alt={review.userName}
          className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100 dark:ring-surface-dark-border"
        />
        <div>
          <div className="flex items-center gap-1.5">
            <p className="font-semibold text-gray-900 dark:text-white text-sm">
              {review.userName}
            </p>
            {review.verified && (
              <HiCheckCircle size={14} className="text-green-500" />
            )}
          </div>
          <p className="text-xs text-gray-400">{formatDateShort(review.date)}</p>
        </div>
      </div>

      {/* Rating stars */}
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <HiStar
            key={i}
            size={16}
            className={i < review.rating ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'}
          />
        ))}
      </div>
    </div>

    {/* Review title */}
    <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">
      {review.title}
    </h4>

    {/* Review comment */}
    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
      {review.comment}
    </p>

    {/* Footer */}
    <div className="flex items-center justify-between border-t border-gray-100 dark:border-surface-dark-border pt-3">
      {review.verified && (
        <span className="badge-success text-xs">Verified Purchase</span>
      )}
      <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-primary-500 transition-colors ml-auto">
        <FiThumbsUp size={13} />
        Helpful ({review.helpful})
      </button>
    </div>
  </motion.div>
);

export default ReviewCard;
