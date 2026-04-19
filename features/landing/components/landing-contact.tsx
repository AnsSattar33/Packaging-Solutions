import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { JobsLink } from "@/features/jobs/components/jobs-link"

import type { LandingContact } from "../types"

type LandingContactProps = {
  id?: string
  data: LandingContact
}

export function LandingContact({ id, data }: LandingContactProps) {
  const mailto = `mailto:${data.email}`
  const tel = `tel:${data.phone.replace(/\s/g, "")}`

  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-border/60 bg-primary py-20 text-primary-foreground sm:py-24"
    >
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {data.title}
          </h2>
          <p className="mt-4 max-w-xl text-primary-foreground/85">{data.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <a href={mailto}>{data.email}</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <a href={tel}>{data.phone}</a>
            </Button>
          </div>
        </div>
        <div className="rounded-2xl border border-primary-foreground/20 bg-primary-foreground/5 p-8 backdrop-blur-sm">
          <p className="text-sm font-medium text-primary-foreground/90">
            Hiring packaging engineers & program leads
          </p>
          <p className="mt-2 text-sm text-primary-foreground/75">
            Join a team obsessed with tolerances, supplier coaching, and the
            moment a customer opens the box.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <JobsLink
              variant="secondary"
              size="default"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              View open roles
            </JobsLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
