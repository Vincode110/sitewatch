import { MotionConfig } from "framer-motion"
import { PreviewRibbon, SiteHeader } from "../components/SiteHeader"
import { Hero } from "../components/Hero"
import { ServiceIndex } from "../components/ServiceIndex"
import { WhyJtno } from "../components/WhyJtno"
import { Deployment } from "../components/Deployment"
import { Locations } from "../components/Locations"
import { RfqForm } from "../components/RfqForm"
import { ContactStrip, MobileActionBar, SiteFooter } from "../components/ContactFooter"

export default function Index() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen overflow-x-clip bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] font-sans text-foreground md:pb-0">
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
    </MotionConfig>
  )
}
