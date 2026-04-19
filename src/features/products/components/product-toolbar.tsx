"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

import type { AvailabilityFilter, PriceBandFilter, ProductSortOption } from "../types"

type ProductToolbarProps = {
  availability: AvailabilityFilter
  onAvailabilityChange: (v: AvailabilityFilter) => void
  priceBand: PriceBandFilter
  onPriceBandChange: (v: PriceBandFilter) => void
  sort: ProductSortOption
  onSortChange: (v: ProductSortOption) => void
}

const segmentBtn =
  "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm"

export function ProductToolbar({
  availability,
  onAvailabilityChange,
  priceBand,
  onPriceBandChange,
  sort,
  onSortChange,
}: ProductToolbarProps) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-1 flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-end">
        <fieldset className="min-w-0 space-y-2">
          <legend className="text-xs font-medium text-muted-foreground">Availability</legend>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Availability">
            <button
              type="button"
              className={cn(
                segmentBtn,
                availability === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:bg-muted"
              )}
              onClick={() => onAvailabilityChange("all")}
            >
              All
            </button>
            <button
              type="button"
              className={cn(
                segmentBtn,
                availability === "in-stock"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:bg-muted"
              )}
              onClick={() => onAvailabilityChange("in-stock")}
            >
              In stock
            </button>
          </div>
        </fieldset>

        <fieldset className="min-w-0 space-y-2">
          <legend className="text-xs font-medium text-muted-foreground">Price</legend>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Price">
            {(
              [
                { id: "all" as const, label: "All" },
                { id: "under-2000" as const, label: "Under Rs 2,000" },
                { id: "under-5000" as const, label: "Under Rs 5,000" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={cn(
                  segmentBtn,
                  priceBand === opt.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-muted"
                )}
                onClick={() => onPriceBandChange(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="w-full space-y-2 sm:max-w-xs lg:w-56">
        <Label htmlFor="product-sort" className="text-xs text-muted-foreground">
          Sort
        </Label>
        <Select value={sort} onValueChange={(v) => onSortChange(v as ProductSortOption)}>
          <SelectTrigger id="product-sort" className="w-full">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="price-asc">Price: Low to high</SelectItem>
            <SelectItem value="price-desc">Price: High to low</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
