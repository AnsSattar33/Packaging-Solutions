import type { LandingContent } from "../types"

const CONTENT: LandingContent = {
  hero: {
    kicker: "Packaging engineering & sourcing",
    title: "Ship products with packaging that",
    highlight: "protects, scales, and tells your story.",
    subtitle:
      "From structural design and material selection to supplier quality and logistics alignment, we partner with product teams to deliver packaging programs that hold up in the real world.",
    primaryCta: { label: "Request a quote", href: "#contact", variant: "default" },
    secondaryCta: {
      label: "Explore capabilities",
      href: "#capabilities",
      variant: "outline",
    },
  },
  capabilities: [
    {
      title: "Structural design",
      description:
        "CAD-ready concepts, dielines, and testing plans tuned for your supply chain and fulfillment model.",
      icon: "package",
    },
    {
      title: "Sustainable materials",
      description:
        "Reduce waste with thoughtful substrates, recyclability guidance, and documentation for retail programs.",
      icon: "leaf",
    },
    {
      title: "Logistics-ready builds",
      description:
        "Stack strength, cube utilization, and palletization—designed for fewer touches and fewer returns.",
      icon: "truck",
    },
    {
      title: "Quality at scale",
      description:
        "SOPs, audits, and inline checks so every lot matches the sample you approved.",
      icon: "shield",
    },
  ],
  process: [
    {
      step: "01",
      title: "Discovery",
      description:
        "We map constraints: product fragility, channels, climate, and line speeds.",
    },
    {
      step: "02",
      title: "Design & prototype",
      description:
        "Iterate fast with physical samples and measurable performance criteria.",
    },
    {
      step: "03",
      title: "Scale & sustain",
      description:
        "Lock specifications, onboard suppliers, and monitor KPIs as volumes grow.",
    },
  ],
  stats: [
    { value: "120+", label: "Programs launched" },
    { value: "38", label: "Global supplier partners" },
    { value: "4.9★", label: "Avg. client satisfaction" },
    { value: "72h", label: "Typical prototype cycle" },
  ],
  contact: {
    title: "Tell us what you are shipping next.",
    body: "Share your timeline, volumes, and any certification needs—we will respond with a clear path forward.",
    email: "hello@packagingsolutions.example",
    phone: "+1 (555) 010-2400",
  },
}

export function getLandingContentSync(): LandingContent {
  return CONTENT
}

export async function getLandingContent(): Promise<LandingContent> {
  return CONTENT
}
