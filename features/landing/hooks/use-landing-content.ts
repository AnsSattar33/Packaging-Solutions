"use client"

import { useMemo } from "react"

import { getLandingContentSync } from "../api/landing-data"
import type { LandingContent } from "../types"

export function useLandingContent(): LandingContent {
  return useMemo(() => getLandingContentSync(), [])
}
