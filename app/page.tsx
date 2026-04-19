import type { Metadata } from "next"

import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { LandingPage } from "@/features/landing"

export const metadata: Metadata = {
  title: "Packaging Solutions — Engineering-first packaging programs",
  description:
    "Structural packaging design, sustainable materials, supplier quality, and logistics-ready programs for product teams that ship at scale.",
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <LandingPage />
      <SiteFooter />
    </>
  )
}
