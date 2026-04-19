import { Skeleton } from "@/components/ui/skeleton"
import { ProductGridSkeleton } from "@/features/products/components/product-grid-skeleton"

export default function CollectionProductsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="max-w-3xl space-y-3">
        <Skeleton className="h-10 w-56 max-w-full sm:h-11 sm:w-72" />
        <Skeleton className="h-4 w-full max-w-xl" />
        <Skeleton className="h-4 w-full max-w-lg" />
      </div>
      <div className="mt-10 rounded-xl border border-border/80 bg-card/60 p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-9 w-16 rounded-lg" />
            <Skeleton className="h-9 w-24 rounded-lg" />
            <Skeleton className="h-9 w-20 rounded-lg" />
            <Skeleton className="h-9 w-32 rounded-lg" />
          </div>
          <Skeleton className="h-9 w-full rounded-lg sm:max-w-xs" />
        </div>
      </div>
      <div className="mt-10">
        <ProductGridSkeleton count={10} />
      </div>
    </div>
  )
}
