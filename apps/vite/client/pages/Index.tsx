import { PreviewRibbon, SiteHeader } from "../components/SiteHeader"
import { Hero } from "../components/Hero"
import { ServiceIndex } from "../components/ServiceIndex"
import { WhyJtno } from "../components/WhyJtno"
import { Deployment } from "../components/Deployment"
import { Locations } from "../components/Locations"
import { RfqForm } from "../components/RfqForm"
import { ContactStrip, MobileActionBar, SiteFooter } from "../components/ContactFooter"
import { useScrollReveal } from "../lib/reveal"

export default function Index() {
  useScrollReveal()

  return (
    <div className="min-h-screen overflow-x-clip bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] font-sans text-foreground md:pb-0">
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-ds-md focus:top-ds-md focus:z-[60] focus:bg-background focus:px-ds-md focus:py-ds-sm focus:font-mono focus:text-sm focus:text-foreground focus:outline-2 focus:outline-ring">
        Skip to content
      </a>
      <PreviewRibbon />
      <SiteHeader />
      <main className="min-h-screen bg-background">
        <Hero />
        <ServiceIndex />
        <WhyJtno />
        <Deployment />
        <Locations />
        <RfqForm />
        <ContactStrip />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </div>
  )
}
