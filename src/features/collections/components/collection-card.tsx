import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

import type { Collection } from "../types"

type CollectionCardProps = {
  collection: Collection
  className?: string
}

export function CollectionCard({ collection, className }: CollectionCardProps) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className={cn("group block outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
    >
      <article className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-sm transition-shadow duration-300 hover:shadow-md">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <Image
            src={collection.imageSrc}
            alt={collection.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            priority={false}
          />
          <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent px-4 py-3">
            <h2 className="text-sm font-semibold tracking-tight text-white sm:text-base">
              {collection.title}
            </h2>
          </div>
        </div>
        <div className="px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {collection.categoryName}
          </p>
        </div>
      </article>
    </Link>
  )
}
