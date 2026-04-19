import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { productDetailPath } from "@/features/products/api/product-paths"
import { formatPkr } from "@/utils/format-currency"

import type { Product } from "../types"

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const href = productDetailPath(product.collectionSlug, product.id)

  return (
    <Link href={href} className="group block h-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <Card className="flex h-full flex-col overflow-hidden border-border/80 transition-shadow duration-300 group-hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {!product.inStock ? (
          <span className="absolute left-3 top-3 rounded-md bg-background/90 px-2 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
            Out of stock
          </span>
        ) : null}
      </div>
      <CardContent className="flex flex-1 flex-col gap-1 p-4 pt-4">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug tracking-tight">
          {product.name}
        </h3>
        <p className="text-sm font-semibold text-foreground">{formatPkr(product.pricePkr)}</p>
      </CardContent>
      <CardFooter className="mt-auto border-t border-border/60 p-4 pt-0">
        <span
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "flex w-full justify-center"
          )}
        >
          Choose options
        </span>
      </CardFooter>
    </Card>
    </Link>
  )
}
