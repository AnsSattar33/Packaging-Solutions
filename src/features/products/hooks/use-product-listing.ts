"use client"

import { useCallback, useMemo, useState } from "react"

import type {
  AvailabilityFilter,
  PriceBandFilter,
  Product,
  ProductSortOption,
} from "../types"

type UseProductListingArgs = {
  initialProducts: Product[]
}

type UseProductListingResult = {
  products: Product[]
  availability: AvailabilityFilter
  setAvailability: (v: AvailabilityFilter) => void
  priceBand: PriceBandFilter
  setPriceBand: (v: PriceBandFilter) => void
  sort: ProductSortOption
  setSort: (v: ProductSortOption) => void
  resetFilters: () => void
}

function matchesPriceBand(pricePkr: number, band: PriceBandFilter): boolean {
  if (band === "all") return true
  if (band === "under-2000") return pricePkr < 2000
  if (band === "under-5000") return pricePkr < 5000
  return true
}

function sortProducts(list: Product[], sort: ProductSortOption): Product[] {
  const next = [...list]
  if (sort === "price-asc") {
    next.sort((a, b) => a.pricePkr - b.pricePkr)
  } else if (sort === "price-desc") {
    next.sort((a, b) => b.pricePkr - a.pricePkr)
  } else {
    next.sort((a, b) => {
      if (a.featured === b.featured) return a.name.localeCompare(b.name)
      return a.featured ? -1 : 1
    })
  }
  return next
}

export function useProductListing({
  initialProducts,
}: UseProductListingArgs): UseProductListingResult {
  const [availability, setAvailability] = useState<AvailabilityFilter>("all")
  const [priceBand, setPriceBand] = useState<PriceBandFilter>("all")
  const [sort, setSort] = useState<ProductSortOption>("featured")

  const products = useMemo(() => {
    let list = initialProducts
    if (availability === "in-stock") {
      list = list.filter((p) => p.inStock)
    }
    list = list.filter((p) => matchesPriceBand(p.pricePkr, priceBand))
    return sortProducts(list, sort)
  }, [availability, initialProducts, priceBand, sort])

  const resetFilters = useCallback(() => {
    setAvailability("all")
    setPriceBand("all")
    setSort("featured")
  }, [])

  return {
    products,
    availability,
    setAvailability,
    priceBand,
    setPriceBand,
    sort,
    setSort,
    resetFilters,
  }
}
