import React from "react";

// ─── Shimmer keyframe injected once ────────────────────────────────────────
const shimmerStyle = `
@keyframes shimmer {
  0%   { background-position: -700px 0; }
  100% { background-position:  700px 0; }
}
.shimmer {
  background: linear-gradient(
    90deg,
    #1f2937 25%,
    #374151 37%,
    #1f2937 63%
  );
  background-size: 700px 100%;
  animation: shimmer 1.4s infinite linear;
}
`;

// ─── Skeleton primitives ────────────────────────────────────────────────────
const SkeletonBox: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`shimmer rounded ${className}`} />
);

// ─── Single product card skeleton ──────────────────────────────────────────
export const ProductCardSkeleton: React.FC = () => (
  <div className="rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 p-0 flex flex-col">
    {/* Image placeholder */}
    <SkeletonBox className="w-full h-52" />

    <div className="p-4 flex flex-col gap-3">
      {/* Badge row */}
      <div className="flex gap-2">
        <SkeletonBox className="h-5 w-16 rounded-full" />
        <SkeletonBox className="h-5 w-12 rounded-full" />
      </div>

      {/* Title */}
      <SkeletonBox className="h-4 w-3/4" />
      <SkeletonBox className="h-4 w-1/2" />

      {/* Rating */}
      <div className="flex gap-1 items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonBox key={i} className="h-3 w-3 rounded-full" />
        ))}
        <SkeletonBox className="h-3 w-8 ml-1" />
      </div>

      {/* Price row */}
      <div className="flex items-center justify-between mt-1">
        <SkeletonBox className="h-6 w-20" />
        <SkeletonBox className="h-6 w-14 rounded-full" />
      </div>

      {/* Button */}
      <SkeletonBox className="h-10 w-full rounded-xl mt-1" />
    </div>
  </div>
);

// ─── Grid of skeleton cards ─────────────────────────────────────────────────
interface SkeletonLoaderProps {
  count?: number;
  columns?: 2 | 3 | 4;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  count = 8,
  columns = 4,
}) => {
  const colClass: Record<number, string> = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  return (
    <>
      {/* Inject shimmer keyframes once */}
      <style>{shimmerStyle}</style>

      <div className={`grid ${colClass[columns]} gap-6`}>
        {Array.from({ length: count }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </>
  );
};

// ─── Product Detail Skeleton ─────────────────────────────────────────────────
export const ProductDetailSkeleton: React.FC = () => (
  <>
    <style>{shimmerStyle}</style>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <SkeletonBox className="aspect-square rounded-3xl" />
      <div className="space-y-4">
        <SkeletonBox className="h-5 w-24" />
        <SkeletonBox className="h-8 w-3/4" />
        <SkeletonBox className="h-8 w-1/2" />
        <SkeletonBox className="h-20 w-full" />
        <SkeletonBox className="h-14 w-full rounded-2xl" />
        <div className="flex gap-3">
          <SkeletonBox className="h-12 flex-1 rounded-2xl" />
          <SkeletonBox className="h-12 w-12 rounded-2xl" />
        </div>
      </div>
    </div>
  </>
);

export default SkeletonLoader;

