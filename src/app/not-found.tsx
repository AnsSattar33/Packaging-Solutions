import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="max-w-md text-center text-sm text-muted-foreground">
        The page you requested does not exist or the collection slug is invalid.
      </p>
      <Button asChild>
        <Link href="/">Back to shop</Link>
      </Button>
    </div>
  )
}
