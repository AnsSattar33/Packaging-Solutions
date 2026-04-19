import { collectionsShopMetadata } from "@/features/collections/metadata"
import { CollectionsShopView } from "@/features/collections/components/collections-shop-view"

export const metadata = collectionsShopMetadata

export default function HomePage() {
  return <CollectionsShopView />
}
