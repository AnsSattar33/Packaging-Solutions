import { Container } from "@/components/layout/container"

import type { LandingProcessStep } from "../types"

type LandingProcessProps = {
  id?: string
  steps: LandingProcessStep[]
}

export function LandingProcess({ id, steps }: LandingProcessProps) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-y border-border/60 bg-muted/25 py-20 sm:py-24"
    >
      <Container>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          A clear process, end to end
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          No black boxes—just accountable milestones, documented approvals, and
          packaging that survives your next growth curve.
        </p>
        <ol className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {steps.map((step) => (
            <li
              key={step.step}
              className="rounded-2xl border border-border/80 bg-background p-6 shadow-sm"
            >
              <span className="font-mono text-sm font-medium text-primary">
                {step.step}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
