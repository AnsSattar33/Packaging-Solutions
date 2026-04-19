import Link from "next/link"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"

export default function JobsPage() {
  return (
    <div className="min-h-svh bg-muted/30 py-16">
      <Container className="max-w-lg space-y-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Careers</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Job listings and filters belong in{" "}
            <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">
              src/features/jobs
            </code>
            .
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/">Back to shop</Link>
        </Button>
      </Container>
    </div>
  )
}
