"use client"

import { useState } from "react"

import type { AuthUser } from "../types"

type UseAuthUserResult = {
  user: AuthUser
  isLoading: boolean
  setUser: (user: AuthUser) => void
}

export function useAuthUser(): UseAuthUserResult {
  const [user, setUser] = useState<AuthUser>(null)
  return { user, isLoading: false, setUser }
}
