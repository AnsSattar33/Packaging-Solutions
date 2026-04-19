import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getCollectionBySlug } from "@/features/collections/api/collections-data"
import { ProductListingClient } from "@/features/products/components/product-listing-client"
import { getProductsByCollectionSlug } from "@/features/products/api/products-data"

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)
  if (!collection) {
    return { title: "Collection" }
  }
  return {
    title: `${collection.title} — Packaging Solutions`,
    description: collection.description,
  }
}

export default async function CollectionProductsPage({ params }: PageProps) {
  const { slug } = await params
  const collection = getCollectionBySlug(slug)
  if (!collection) {
    notFound()
  }

  const products = getProductsByCollectionSlug(slug)

  return (
    <ProductListingClient
      header={{
        title: collection.title,
        description: collection.description,
      }}
      initialProducts={products}
    />
  )
}
