import { Leaf, Package, ShieldCheck, Truck } from "lucide-react"

import { Container } from "@/components/layout/container"
import { cn } from "@/lib/utils"

import type { LandingCapability } from "../types"

const icons = {
  package: Package,
  leaf: Leaf,
  truck: Truck,
  shield: ShieldCheck,
} as const

type LandingCapabilitiesProps = {
  id?: string
  items: LandingCapability[]
}

export function LandingCapabilities({ id, items }: LandingCapabilitiesProps) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for teams that care about the unboxing moment and the pallet
            after it.
          </h2>
          <p className="mt-4 text-muted-foreground">
            One partner across design intent, manufacturing reality, and the KPIs
            your operations team measures every week.
          </p>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = icons[item.icon]
            return (
              <li
                key={item.title}
                className={cn(
                  "flex flex-col rounded-2xl border border-border/80 bg-card p-6 shadow-sm",
                  "transition-shadow hover:shadow-md"
                )}
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
