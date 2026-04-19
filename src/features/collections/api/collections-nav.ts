import { getCollections } from "./collections-data"

export type CollectionNavLink = {
  href: string
  label: string
}

export function getCollectionNavLinks(): CollectionNavLink[] {
  return getCollections().map((c) => ({
    href: `/collections/${c.slug}`,
    label: c.navLabel,
  }))
}
