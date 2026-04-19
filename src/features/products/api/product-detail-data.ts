import { getAllProducts } from "./products-data"
import type { Product, ProductDetail, ProductVariantTier } from "../types"

const GALLERY_EXTRA = [
  "https://images.unsplash.com/photo-1610889556528-9a770e77b9df?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
] as const

function defaultVariantTiers(basePrice: number): ProductVariantTier[] {
  const hi = Math.round(basePrice * 1.08)
  const lo = Math.max(50, Math.round(basePrice * 0.9))
  return [
    { id: "tier-50", label: "50 pcs", pricePerUnitPkr: hi },
    { id: "tier-100", label: "100 pcs", pricePerUnitPkr: basePrice },
    { id: "tier-200", label: "200 pcs", pricePerUnitPkr: lo },
  ]
}

function defaultCopy(product: Product) {
  return {
    features: [
      "Retail-ready print registration and consistent seal alignment batch to batch.",
      "Designed for shelf presence with a matte face and crisp panel transitions.",
      "Compatible with common filling lines and check-weigher tolerances.",
    ],
    materialsAndCare: [
      "Multi-layer barrier film selected for aroma retention and puncture resistance.",
      "Store sealed pouches in a cool, dry place away from direct sunlight.",
      "Spot-clean exterior panels; avoid abrasive cleaners that can dull matte finishes.",
    ],
    merchandisingTips: [
      "Use front-facing hero photography with a single pouch angled 15° for depth.",
      "Pair with a simple kraft tray for cross-merchandising in grab-and-go sets.",
      "Keep facings odd-numbered on shelf—visual tension reads as premium.",
    ],
  }
}

const DETAIL_OVERRIDES: Partial<
  Record<
    string,
    Pick<
      ProductDetail,
      | "displayName"
      | "heroOverlayTitle"
      | "summary"
      | "features"
      | "materialsAndCare"
      | "merchandisingTips"
      | "variantTiers"
      | "headlinePricePkr"
    >
  >
> = {
  "p-pch-1": {
    displayName: "Black Standup Pouch 12x20cm",
    heroOverlayTitle: "12x20 cm Black Standalone Pouches",
    summary:
      "Premium matte black standup pouch sized for 100–150g fills—ideal for coffee, tea, and specialty dry blends. Barrier film helps protect aroma while keeping panels camera-ready for DTC unboxing.",
    features: [
      "Matte black exterior with high-contrast edge definition for premium shelf presence.",
      "Reclosable zipper option compatible with manual and semi-auto filling workflows.",
      "Panel layout tuned for front brand lockup + back nutrition storytelling.",
    ],
    materialsAndCare: [
      "PET / PE laminate with oxygen and moisture barrier suited to whole-bean and ground coffee.",
      "Heat-seal integrity tested against typical drop and vibration profiles.",
      "Avoid over-tightening fill volumes—leave headspace for zipper track performance.",
    ],
    merchandisingTips: [
      "Lead with a single hero pouch and a small stack behind to imply velocity.",
      "Use a warm wood riser to contrast the matte black and improve perceived depth.",
      "Pair with a tasting note card insert to lift AOV in gift sets.",
    ],
    variantTiers: [
      { id: "tier-50", label: "50 pcs", pricePerUnitPkr: 1250 },
      { id: "tier-100", label: "100 pcs", pricePerUnitPkr: 1150 },
      { id: "tier-200", label: "200 pcs", pricePerUnitPkr: 1050 },
    ],
    headlinePricePkr: 1150,
  },
}

function buildGallery(product: Product): { src: string; alt: string }[] {
  const hash = product.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0)
  const extraA = GALLERY_EXTRA[hash % GALLERY_EXTRA.length]
  const extraB = GALLERY_EXTRA[(hash + 1) % GALLERY_EXTRA.length]
  return [
    { src: product.imageSrc, alt: product.imageAlt },
    { src: extraA, alt: `${product.name} — alternate angle` },
    { src: extraB, alt: `${product.name} — lifestyle context` },
  ]
}

export function getProductDetail(productId: string): ProductDetail | null {
  const product = getAllProducts().find((p) => p.id === productId) ?? null
  if (!product) return null

  const defaults = defaultCopy(product)
  const override = DETAIL_OVERRIDES[productId]

  const variantTiers = override?.variantTiers ?? defaultVariantTiers(product.pricePkr)
  const headlinePricePkr =
    override?.headlinePricePkr ??
    Math.min(...variantTiers.map((t) => t.pricePerUnitPkr))

  return {
    ...product,
    displayName: override?.displayName ?? product.name,
    heroOverlayTitle: override?.heroOverlayTitle ?? product.name,
    gallery: buildGallery(product),
    summary:
      override?.summary ??
      `${product.name} is engineered for dependable runs, clean graphics, and predictable performance on your line. Pricing shown in PKR; volume tiers help align unit economics as you scale.`,
    features: override?.features ?? defaults.features,
    materialsAndCare: override?.materialsAndCare ?? defaults.materialsAndCare,
    merchandisingTips: override?.merchandisingTips ?? defaults.merchandisingTips,
    variantTiers,
    headlinePricePkr,
  }
}

export function getProductDetailInCollection(
  collectionSlug: string,
  productId: string
): ProductDetail | null {
  const detail = getProductDetail(productId)
  if (!detail || detail.collectionSlug !== collectionSlug) {
    return null
  }
  return detail
}
