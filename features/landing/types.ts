export type LandingCta = {
  label: string
  href: string
  variant?: "default" | "outline"
}

export type LandingHeroContent = {
  kicker: string
  title: string
  highlight: string
  subtitle: string
  primaryCta: LandingCta
  secondaryCta: LandingCta
}

export type LandingCapability = {
  title: string
  description: string
  icon: "package" | "leaf" | "truck" | "shield"
}

export type LandingProcessStep = {
  step: string
  title: string
  description: string
}

export type LandingStat = {
  value: string
  label: string
}

export type LandingContact = {
  title: string
  body: string
  email: string
  phone: string
}

export type LandingContent = {
  hero: LandingHeroContent
  capabilities: LandingCapability[]
  process: LandingProcessStep[]
  stats: LandingStat[]
  contact: LandingContact
}
