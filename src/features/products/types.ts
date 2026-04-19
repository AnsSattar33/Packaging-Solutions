export type ProductId = string

export type Product = {
  id: ProductId
  collectionSlug: string
  name: string
  pricePkr: number
  imageSrc: string
  imageAlt: string
  inStock: boolean
  featured: boolean
}

export type ProductVariantTier = {
  id: string
  label: string
  pricePerUnitPkr: number
}

export type ProductDetail = Product & {
  displayName: string
  heroOverlayTitle: string
  gallery: { src: string; alt: string }[]
  summary: string
  features: string[]
  materialsAndCare: string[]
  merchandisingTips: string[]
  variantTiers: ProductVariantTier[]
  headlinePricePkr: number
}

export type ProductSortOption = "featured" | "price-asc" | "price-desc"

export type AvailabilityFilter = "all" | "in-stock"

export type PriceBandFilter = "all" | "under-2000" | "under-5000"
