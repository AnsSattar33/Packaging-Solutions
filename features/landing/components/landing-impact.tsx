import { Container } from "@/components/layout/container"

import type { LandingStat } from "../types"

type LandingImpactProps = {
  id?: string
  stats: LandingStat[]
}

export function LandingImpact({ id, stats }: LandingImpactProps) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Outcomes you can brief your leadership on
            </h2>
            <p className="mt-4 text-muted-foreground">
              We align packaging decisions to damage rates, throughput, and total
              landed cost—not just aesthetics.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border/80 bg-background p-6 shadow-sm"
              >
                <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
