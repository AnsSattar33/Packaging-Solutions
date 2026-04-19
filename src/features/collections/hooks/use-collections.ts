"use client"

import { useMemo } from "react"

import { getCollections } from "../api/collections-data"
import type { Collection } from "../types"

export function useCollections(): Collection[] {
  return useMemo(() => getCollections(), [])
}
