"use client"

import { useProductListing } from "../hooks/use-product-listing"
import type { Product } from "../types"

import { ProductGrid } from "./product-grid"
import { ProductToolbar } from "./product-toolbar"

export type ProductListingHeader = {
  title: string
  description: string
}

type ProductListingClientProps = {
  header: ProductListingHeader
  initialProducts: Product[]
}

export function ProductListingClient({
  header,
  initialProducts,
}: ProductListingClientProps) {
  const {
    products,
    availability,
    setAvailability,
    priceBand,
    setPriceBand,
    sort,
    setSort,
  } = useProductListing({ initialProducts })

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <header className="max-w-3xl space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{header.title}</h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {header.description}
        </p>
      </header>

      <div className="mt-10 rounded-xl border border-border/80 bg-card/60 p-4 shadow-sm sm:p-6">
        <ProductToolbar
          availability={availability}
          onAvailabilityChange={setAvailability}
          priceBand={priceBand}
          onPriceBandChange={setPriceBand}
          sort={sort}
          onSortChange={setSort}
        />
      </div>

      <div className="mt-10">
        <ProductGrid products={products} />
      </div>
    </div>
  )
}
