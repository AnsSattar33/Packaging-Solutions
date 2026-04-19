import Link from "next/link"
import { Search, ShoppingBag, UserRound } from "lucide-react"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import type { CollectionNavLink } from "@/features/collections/api/collections-nav"
import { cn } from "@/lib/utils"

type StoreNavbarProps = {
  navLinks: CollectionNavLink[]
  className?: string
}

export function StoreNavbar({ navLinks, className }: StoreNavbarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border/70 bg-background/90 shadow-sm backdrop-blur-md",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid h-16 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
          <div className="flex justify-start">
            <Button type="button" variant="ghost" size="icon" aria-label="Search">
              <Search className="size-5" />
            </Button>
          </div>

          <Link
            href="/"
            className="text-center text-sm font-semibold tracking-tight sm:text-base"
          >
            Packaging<span className="text-primary">Solutions</span>
          </Link>

          <div className="flex justify-end gap-0.5">
            <ThemeToggle />
            <Button variant="ghost" size="icon" aria-label="Account" asChild>
              <Link href="/login">
                <UserRound className="size-5" />
              </Link>
            </Button>
            <Button type="button" variant="ghost" size="icon" aria-label="Cart">
              <ShoppingBag className="size-5" />
            </Button>
          </div>
        </div>

        <nav
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Collections"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="shrink-0 rounded-full border border-transparent bg-muted/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border hover:bg-background hover:text-foreground sm:text-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
