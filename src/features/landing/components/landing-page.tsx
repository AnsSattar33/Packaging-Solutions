import { getLandingContent } from "../api/landing-data"
import { LandingCapabilities } from "./landing-capabilities"
import { LandingContact } from "./landing-contact"
import { LandingHero } from "./landing-hero"
import { LandingImpact } from "./landing-impact"
import { LandingProcess } from "./landing-process"

export async function LandingPage() {
  const content = await getLandingContent()

  return (
    <main>
      <LandingHero data={content.hero} />
      <LandingCapabilities id="capabilities" items={content.capabilities} />
      <LandingProcess id="process" steps={content.process} />
      <LandingImpact id="impact" stats={content.stats} />
      <LandingContact id="contact" data={content.contact} />
    </main>
  )
}
