"use client"

import { useMemo } from "react"

import { DASHBOARD_PATHS } from "../api/dashboard-paths"
import type { DashboardNavItem } from "../types"

const defaultNav: DashboardNavItem[] = [
  { label: "Overview", href: DASHBOARD_PATHS.home },
  { label: "Orders", href: DASHBOARD_PATHS.orders },
  { label: "Settings", href: DASHBOARD_PATHS.settings },
]

export function useDashboardNav(items: DashboardNavItem[] = defaultNav) {
  return useMemo(() => items, [items])
}
