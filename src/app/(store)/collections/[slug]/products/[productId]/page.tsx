import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getCollectionBySlug } from "@/features/collections/api/collections-data"
import { getProductDetailInCollection } from "@/features/products/api/product-detail-data"
import { ProductDetailClient } from "@/features/products/components/product-detail-client"

type PageProps = {
  params: Promise<{ slug: string; productId: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, productId } = await params
  const detail = getProductDetailInCollection(slug, productId)
  if (!detail) {
    return { title: "Product" }
  }
  return {
    title: `${detail.displayName} — Packaging Solutions`,
    description: detail.summary,
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug, productId } = await params
  const collection = getCollectionBySlug(slug)
  const detail = getProductDetailInCollection(slug, productId)
  if (!collection || !detail) {
    notFound()
  }

  return (
    <ProductDetailClient detail={detail} collectionTitle={collection.title} />
  )
}
