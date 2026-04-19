import Link from "next/link"

import { Button } from "@/components/ui/button"

import { AUTH_PATHS } from "../api/auth-paths"

export function SignInButton() {
  return (
    <Button asChild variant="outline" size="sm">
      <Link href={AUTH_PATHS.login}>Log in</Link>
    </Button>
  )
}
