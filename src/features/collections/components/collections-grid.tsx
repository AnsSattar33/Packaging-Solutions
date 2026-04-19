import type { Collection } from "../types"

import { CollectionCard } from "./collection-card"

type CollectionsGridProps = {
  collections: Collection[]
}

export function CollectionsGrid({ collections }: CollectionsGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((collection) => (
        <li key={collection.id}>
          <CollectionCard collection={collection} />
        </li>
      ))}
    </ul>
  )
}
