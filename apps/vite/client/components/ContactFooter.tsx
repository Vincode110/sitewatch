import { MessageCircle, Phone } from "lucide-react"
import { PHONE_TEL, WHATSAPP_DESK } from "../lib/contact"

export function ContactStrip() {
  return (
    <section id="contact" className="scroll-mt-28 bg-accent text-accent-foreground">
      <div data-reveal className="mx-auto flex max-w-[1360px] flex-col gap-ds-lg px-ds-md py-ds-xl md:px-ds-xl lg:flex-row lg:items-center lg:justify-between lg:py-ds-2xl">
        <div>
          <h2 className="font-sans text-3xl font-extrabold leading-tight tracking-[-0.025em] text-accent-foreground md:text-4xl">Prefer to talk?</h2>
          <p className="mt-ds-sm font-mono text-lg tabular-nums text-accent-foreground md:text-xl">+91 98782 48117 · 0172-5070601</p>
        </div>
        <div className="flex flex-col gap-ds-sm sm:flex-row">
          <a href={PHONE_TEL} aria-label="Call now: operations mobile +91 98782 48117" className="ds-button min-h-12 border-accent-foreground bg-accent-foreground px-ds-lg text-[15px] text-accent hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-foreground"><Phone className="h-4 w-4" aria-hidden="true" />Call now</a>
          <a href={WHATSAPP_DESK} target="_blank" rel="noopener noreferrer" className="ds-button min-h-12 border-accent-foreground/60 px-ds-lg text-[15px] text-accent-foreground hover:border-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-foreground"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp us</a>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-[1360px] gap-ds-lg px-ds-md py-ds-xl md:px-ds-xl lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-sans text-lg font-extrabold tracking-[-0.01em] text-secondary-foreground">JTNO Services Private Limited</p>
          <p className="mt-ds-xs font-mono text-xs text-secondary-foreground/70">Manpower · Security · Facilities</p>
        </div>
        <div className="flex flex-col gap-ds-sm lg:col-span-7">
          <address className="font-sans text-base not-italic leading-7 text-secondary-foreground/85">SCO 218-219 Sector 34A · Plot 733 Industrial Area Phase 2, Chandigarh</address>
          <p className="font-mono text-sm tabular-nums text-secondary-foreground/85">+91 98782 48117 · 0172-5070601</p>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/20">
        <p className="mx-auto max-w-[1360px] px-ds-md py-ds-md font-mono text-xs leading-5 text-secondary-foreground/70 md:px-ds-xl">Concept preview prepared for JTNO Services by Vineet, Panchkula.</p>
      </div>
    </footer>
  )
}

export function MobileActionBar() {
  return (
    <div role="region" aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background px-ds-md pt-ds-sm pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="grid grid-cols-2 gap-ds-sm">
        <a href={PHONE_TEL} className="ds-button ds-button-secondary min-h-12 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><Phone className="h-4 w-4" aria-hidden="true" />Call</a>
        <a href="#rfq" className="ds-button ds-button-primary min-h-12 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Get a quote</a>
      </div>
    </div>
  )
}
