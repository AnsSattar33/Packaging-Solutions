import { CollectionsShopView } from "@/features/collections/components/collections-shop-view"
import { collectionsShopMetadata } from "@/features/collections/metadata"

export const metadata = collectionsShopMetadata

export default function CollectionsPage() {
  return <CollectionsShopView />
}
