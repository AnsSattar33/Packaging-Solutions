"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useMemo, useState } from "react"
import { BadgeCheck, Leaf, Share2, Star } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { formatPkr } from "@/utils/format-currency"

import type { ProductDetail, ProductVariantTier } from "../types"

type ProductDetailClientProps = {
  detail: ProductDetail
  collectionTitle: string
}

export function ProductDetailClient({ detail, collectionTitle }: ProductDetailClientProps) {
  const [activeImage, setActiveImage] = useState(0)
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(detail.variantTiers.map((t) => [t.id, 0]))
  )

  const setQty = useCallback((tierId: string, next: number) => {
    setQuantities((prev) => ({
      ...prev,
      [tierId]: Math.max(0, Math.min(9_999, next)),
    }))
  }, [])

  const { totalItems, subtotalPkr } = useMemo(() => {
    let items = 0
    let sub = 0
    for (const tier of detail.variantTiers) {
      const q = quantities[tier.id] ?? 0
      items += q
      sub += q * tier.pricePerUnitPkr
    }
    return { totalItems: items, subtotalPkr: sub }
  }, [detail.variantTiers, quantities])

  const onShare = useCallback(async () => {
    const url = typeof window !== "undefined" ? window.location.href : ""
    try {
      if (navigator.share) {
        await navigator.share({ title: detail.displayName, url })
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
      }
    } catch {
      /* user cancelled or clipboard blocked */
    }
  }, [detail.displayName])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <nav className="text-xs text-muted-foreground" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/collections" className="hover:text-foreground">
              Collections
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              href={`/collections/${detail.collectionSlug}`}
              className="hover:text-foreground"
            >
              {collectionTitle}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-foreground">{detail.displayName}</li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start">
        <div className="min-w-0 space-y-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {detail.displayName}
            </h1>
            <p className="mt-4 text-2xl font-semibold tracking-tight">
              {formatPkr(detail.headlinePricePkr)}{" "}
              <span className="text-base font-normal text-muted-foreground">PKR</span>
            </p>
            <button
              type="button"
              className="mt-2 text-sm text-muted-foreground underline-offset-4 hover:underline"
            >
              Shipping calculated at checkout
            </button>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {detail.summary}
          </p>

          <Accordion type="single" collapsible defaultValue="features" className="w-full">
            <AccordionItem value="features">
              <AccordionTrigger className="gap-2 py-4">
                <span className="flex items-center gap-2">
                  <Star className="size-4 shrink-0 text-primary" aria-hidden />
                  Product features
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-inside list-disc space-y-2">
                  {detail.features.map((line, i) => (
                    <li key={`f-${i}`}>{line}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="materials">
              <AccordionTrigger className="gap-2 py-4">
                <span className="flex items-center gap-2">
                  <Leaf className="size-4 shrink-0 text-primary" aria-hidden />
                  Materials and care
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-inside list-disc space-y-2">
                  {detail.materialsAndCare.map((line, i) => (
                    <li key={`m-${i}`}>{line}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="merch">
              <AccordionTrigger className="gap-2 py-4">
                <span className="flex items-center gap-2">
                  <BadgeCheck className="size-4 shrink-0 text-primary" aria-hidden />
                  Merchandising tips
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-inside list-disc space-y-2">
                  {detail.merchandisingTips.map((line, i) => (
                    <li key={`t-${i}`}>{line}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Button type="button" variant="outline" size="sm" className="gap-2" onClick={onShare}>
            <Share2 className="size-4" aria-hidden />
            Share
          </Button>
        </div>

        <div className="min-w-0">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-border/80 bg-muted shadow-sm">
            <Image
              src={detail.gallery[activeImage]?.src ?? detail.imageSrc}
              alt={detail.gallery[activeImage]?.alt ?? detail.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/75 to-transparent px-4 py-3">
              <p className="text-sm font-medium tracking-tight text-white sm:text-base">
                {detail.heroOverlayTitle}
              </p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            {detail.gallery.map((img, index) => (
              <button
                key={`${img.src}-${index}`}
                type="button"
                onClick={() => setActiveImage(index)}
                className={cn(
                  "relative size-20 shrink-0 overflow-hidden rounded-lg border-2 bg-muted transition-shadow sm:size-24",
                  index === activeImage
                    ? "border-foreground shadow-sm"
                    : "border-transparent hover:border-border"
                )}
              >
                <Image
                  src={img.src}
                  alt={`View ${img.alt}`}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-14 border-t border-border pt-10" aria-label="Order variants">
        <div className="overflow-x-auto rounded-xl border border-border/80">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                <th className="px-4 py-3 font-medium">Variant</th>
                <th className="px-4 py-3 font-medium">Quantity</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 text-right font-medium">Variant total</th>
              </tr>
            </thead>
            <tbody>
              {detail.variantTiers.map((tier: ProductVariantTier) => (
                <VariantRow
                  key={tier.id}
                  tier={tier}
                  quantity={quantities[tier.id] ?? 0}
                  onChange={(n) => setQty(tier.id, n)}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Button type="button" variant="outline" size="sm" asChild>
            <Link href="#">View cart</Link>
          </Button>
          <div className="flex flex-col gap-1 text-sm sm:items-end">
            <p className="text-muted-foreground">
              Total items: <span className="font-medium text-foreground">{totalItems}</span>
            </p>
            <p className="text-lg font-semibold">
              Product subtotal: {formatPkr(subtotalPkr)}{" "}
              <span className="text-sm font-normal text-muted-foreground">PKR</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Taxes and shipping calculated at checkout.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

type VariantRowProps = {
  tier: ProductVariantTier
  quantity: number
  onChange: (n: number) => void
}

function VariantRow({ tier, quantity, onChange }: VariantRowProps) {
  const line = quantity * tier.pricePerUnitPkr

  return (
    <tr className="border-b border-border/80 last:border-b-0">
      <td className="px-4 py-4 align-middle font-medium">{tier.label}</td>
      <td className="px-4 py-4 align-middle">
        <div className="inline-flex items-center rounded-lg border border-border bg-background">
          <button
            type="button"
            className="px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
            aria-label="Decrease quantity"
            disabled={quantity <= 0}
            onClick={() => onChange(quantity - 1)}
          >
            −
          </button>
          <span className="min-w-[2.5rem] px-2 py-2 text-center tabular-nums">{quantity}</span>
          <button
            type="button"
            className="px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Increase quantity"
            onClick={() => onChange(quantity + 1)}
          >
            +
          </button>
        </div>
      </td>
      <td className="px-4 py-4 align-middle text-muted-foreground">
        {formatPkr(tier.pricePerUnitPkr)}
        <span className="text-xs"> /ea</span>
      </td>
      <td className="px-4 py-4 text-right align-middle font-medium tabular-nums">
        {formatPkr(line)}
      </td>
    </tr>
  )
}
