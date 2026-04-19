import Link from "next/link"

import { Container } from "@/components/layout/container"
import { cn } from "@/lib/utils"

type SiteFooterProps = {
  className?: string
}

export function SiteFooter({ className }: SiteFooterProps) {
  return (
    <footer
      className={cn("border-t border-border/80 bg-muted/30 py-12", className)}
    >
      <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="text-sm font-semibold tracking-tight">
            Packaging<span className="text-primary">Solutions</span>
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Structural packaging design, sourcing, and quality programs for teams
            that ship physical products at scale.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Product
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link
                href="#capabilities"
                className="text-muted-foreground hover:text-foreground"
              >
                Capabilities
              </Link>
            </li>
            <li>
              <Link
                href="#process"
                className="text-muted-foreground hover:text-foreground"
              >
                How we work
              </Link>
            </li>
            <li>
              <Link
                href="/jobs"
                className="text-muted-foreground hover:text-foreground"
              >
                Careers
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Company
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link
                href="/dashboard"
                className="text-muted-foreground hover:text-foreground"
              >
                Client hub
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="text-muted-foreground hover:text-foreground"
              >
                Request a quote
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Legal
          </p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Privacy (placeholder)</li>
            <li>Terms (placeholder)</li>
          </ul>
        </div>
      </Container>
      <Container className="mt-10 border-t border-border/60 pt-6">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Packaging Solutions. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}
