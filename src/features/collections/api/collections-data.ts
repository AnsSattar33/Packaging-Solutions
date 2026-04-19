import type { Collection } from "../types"

const COLLECTIONS: Collection[] = [
  {
    id: "col-bagasse",
    slug: "bagasse-containers",
    title: "Bagasse Containers",
    categoryName: "Eco food packaging",
    navLabel: "Bagasse",
    description:
      "Compostable molded fiber bowls and clamshells for takeaway, catering, and retail chilled programs.",
    imageSrc:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Stacked eco-friendly food containers on a wooden surface",
  },
  {
    id: "col-pouches",
    slug: "black-pouches",
    title: "Black Pouches",
    categoryName: "Premium flexible packs",
    navLabel: "Pouches",
    description:
      "Matte black stand-up pouches with barrier films—ideal for coffee, snacks, and specialty dry goods.",
    imageSrc:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Coffee packaging pouches arranged on a table",
  },
  {
    id: "col-brownie",
    slug: "brownie-boxes",
    title: "Brownie Boxes",
    categoryName: "Bakery rigid boxes",
    navLabel: "Brownie boxes",
    description:
      "Rigid folding cartons with inserts for brownies, blondies, and confectionery gift sets.",
    imageSrc:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Assorted brownies in a gift box",
  },
  {
    id: "col-cake",
    slug: "cake-boards",
    title: "Cake Boards",
    categoryName: "Display & support",
    navLabel: "Cake boards",
    description:
      "Greased-resistant boards and drums engineered for tiered cakes and patisserie showcases.",
    imageSrc:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Layered chocolate cake on a decorative board",
  },
]

export function getCollections(): Collection[] {
  return COLLECTIONS
}

export function getCollectionBySlug(slug: string): Collection | null {
  return COLLECTIONS.find((c) => c.slug === slug) ?? null
}
