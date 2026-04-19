import { CollectionsGrid } from "./collections-grid"
import { getCollections } from "../api/collections-data"

export function CollectionsShopView() {
  const collections = getCollections()

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Shop</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Collections</h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Minimal, durable packaging chosen for retail presence and line performance. Select a
          collection to view products, pricing in PKR, and availability.
        </p>
      </header>

      <div className="mt-12">
        <CollectionsGrid collections={collections} />
      </div>
    </div>
  )
}
