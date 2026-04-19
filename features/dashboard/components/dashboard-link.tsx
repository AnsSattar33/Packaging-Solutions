import Link from "next/link"

import { Button } from "@/components/ui/button"

import { DASHBOARD_PATHS } from "../api/dashboard-paths"

export function DashboardLink() {
  return (
    <Button asChild variant="ghost" size="sm">
      <Link href={DASHBOARD_PATHS.home}>Client hub</Link>
    </Button>
  )
}
