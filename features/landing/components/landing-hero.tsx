import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"

import type { LandingHeroContent } from "../types"

type LandingHeroProps = {
  data: LandingHeroContent
}

export function LandingHero({ data }: LandingHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,oklch(0.55_0.14_195/0.18),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,oklch(0.55_0.14_195/0.25),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.5 0 0 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.5 0 0 / 0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <Container className="relative py-20 sm:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
          {data.kicker}
        </p>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {data.title}{" "}
          <span className="text-primary">{data.highlight}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {data.subtitle}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href={data.primaryCta.href}>
              {data.primaryCta.label}
              <ArrowRight
                className="size-4 opacity-80"
                data-icon="inline-end"
                aria-hidden
              />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={data.secondaryCta.href}>{data.secondaryCta.label}</Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
