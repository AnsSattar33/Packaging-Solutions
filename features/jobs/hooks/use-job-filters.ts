"use client"

import { useCallback, useMemo, useState } from "react"

export type JobFilters = {
  query: string
  location: string
}

const defaultFilters: JobFilters = {
  query: "",
  location: "",
}

export function useJobFilters(initial: Partial<JobFilters> = {}) {
  const [filters, setFilters] = useState<JobFilters>({
    ...defaultFilters,
    ...initial,
  })

  const setQuery = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, query }))
  }, [])

  const reset = useCallback(() => {
    setFilters({ ...defaultFilters, ...initial })
  }, [initial])

  return useMemo(
    () => ({
      filters,
      setFilters,
      setQuery,
      reset,
    }),
    [filters, reset, setQuery]
  )
}
