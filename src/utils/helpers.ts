// ============================================================
// HELPER UTILITIES
// ============================================================

/**
 * Format a number as currency (USD)
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

/**
 * Format a date string into a readable format
 */
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Format a date string into a short format
 */
export const formatDateShort = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Calculate the discount percentage
 */
export const calcDiscount = (original: number, current: number): number => {
  return Math.round(((original - current) / original) * 100);
};

/**
 * Truncate a string to a given length
 */
export const truncate = (str: string, length: number): string => {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
};

/**
 * Generate an array of star ratings
 */
export const getStars = (rating: number): { full: number; half: boolean; empty: number } => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return { full, half, empty };
};

/**
 * Format large numbers with K/M suffix
 */
export const formatCount = (count: number): string => {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return count.toString();
};

/**
 * Debounce a function
 */
export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  };
};

/**
 * Generate a random ID
 */
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

/**
 * Clamp a value between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Get condition label and color
 */
export const getConditionBadge = (condition: 'new' | 'used' | 'refurbished'): { label: string; className: string } => {
  switch (condition) {
    case 'new':
      return { label: 'New', className: 'tag-new' };
    case 'used':
      return { label: 'Second-Hand', className: 'tag-used' };
    case 'refurbished':
      return { label: 'Refurbished', className: 'badge bg-blue-500 text-white' };
  }
};

/**
 * Get order status badge
 */
export const getOrderStatusBadge = (status: string): { label: string; className: string } => {
  switch (status) {
    case 'pending':
      return { label: 'Pending', className: 'badge-warning' };
    case 'confirmed':
      return { label: 'Confirmed', className: 'badge-primary' };
    case 'shipped':
      return { label: 'Shipped', className: 'badge bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300' };
    case 'delivered':
      return { label: 'Delivered', className: 'badge-success' };
    case 'cancelled':
      return { label: 'Cancelled', className: 'badge-danger' };
    default:
      return { label: status, className: 'badge-primary' };
  }
};

/**
 * Scroll to top of page
 */
export const scrollToTop = (): void => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

/**
 * Check if element is in viewport (for scroll reveal)
 */
export const isInViewport = (element: Element): boolean => {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
};
