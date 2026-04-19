import { StoreFooter } from "@/components/store/store-footer"
import { StoreNavbar } from "@/components/store/store-navbar"
import { getCollectionNavLinks } from "@/features/collections/api/collections-nav"

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const navLinks = getCollectionNavLinks()

  return (
    <div className="flex min-h-svh flex-col">
      <StoreNavbar navLinks={navLinks} />
      <div className="flex-1">{children}</div>
      <StoreFooter collectionLinks={navLinks} />
    </div>
  )
}
