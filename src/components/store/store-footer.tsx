import Link from "next/link"

import type { CollectionNavLink } from "@/features/collections/api/collections-nav"
import { cn } from "@/lib/utils"

type StoreFooterProps = {
  collectionLinks: CollectionNavLink[]
  className?: string
}

export function StoreFooter({ collectionLinks, className }: StoreFooterProps) {
  return (
    <footer
      className={cn(
        "mt-auto border-t border-neutral-800 bg-neutral-950 text-neutral-300",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-tight text-white">
              Packaging<span className="text-primary">Solutions</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-400">
              Premium packaging for modern brands—curated collections, consistent quality, and
              responsive supply.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Quick links
            </p>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-neutral-400 transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/collections"
                  className="text-neutral-400 transition-colors hover:text-white"
                >
                  Collections
                </Link>
              </li>
              {collectionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/login"
                  className="text-neutral-400 transition-colors hover:text-white"
                >
                  Account
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-neutral-800 pt-6 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} Packaging Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
