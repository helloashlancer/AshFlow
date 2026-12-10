import { ProductCardSkeleton } from "@/components/products/ProductCard";

export default function Loading() {
  return (
    <div className="wrap page-top pb-24" aria-busy="true" aria-label="Loading">
      <div className="skeleton h-16 w-2/3 max-w-xl" />
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
