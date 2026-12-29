import { Phone } from "lucide-react"
import { PHONE_TEL, WHATSAPP_DESK } from "../lib/contact"
import WhatsAppIcon from "./WhatsAppIcon"

export function ContactStrip() {
  return (
    <section id="contact" className="scroll-mt-24 bg-primary text-primary-foreground">
      <div data-reveal className="mx-auto flex max-w-[1360px] flex-col gap-ds-lg px-ds-md py-ds-xl md:px-ds-xl lg:flex-row lg:items-center lg:justify-between lg:py-ds-2xl">
        <div>
          <h2 className="font-sans text-3xl font-bold leading-tight tracking-[-0.02em] text-primary-foreground md:text-4xl">Prefer to talk?</h2>
          <p className="mt-ds-xs font-mono text-lg font-semibold tabular-nums text-primary-foreground md:text-xl">+91 98782 48117 · 0172-5070601</p>
        </div>
        <div className="flex flex-col gap-ds-sm sm:flex-row">
          <a href={PHONE_TEL} aria-label="Call now: operations mobile +91 98782 48117" className="ds-button min-h-12 border-secondary bg-secondary px-ds-lg text-[15px] text-secondary-foreground hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            Call now
          </a>
          <a href={WHATSAPP_DESK} target="_blank" rel="noopener noreferrer" className="ds-button min-h-12 border-primary-foreground/50 px-ds-lg text-[15px] text-primary-foreground hover:border-primary-foreground hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-ds-sm px-ds-md py-ds-lg md:flex-row md:items-center md:justify-between md:px-ds-xl">
        <div>
          <p className="font-sans text-base font-bold tracking-[-0.01em] text-secondary-foreground">JTNO Services Private Limited</p>
          <p className="mt-0.5 font-mono text-xs font-medium text-secondary-foreground/65">Manpower · Security · Facilities</p>
        </div>
        <address className="font-sans text-sm not-italic leading-6 text-secondary-foreground/70 md:text-right">SCO 218-219, Sector 34A · Plot 733, Industrial Area Phase 2, Chandigarh</address>
      </div>
    </footer>
  )
}

export function MobileActionBar() {
  return (
    <div role="region" aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background px-ds-md pt-ds-sm pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:hidden">
      <div className="grid grid-cols-2 gap-ds-sm">
        <a href={PHONE_TEL} className="ds-button ds-button-secondary min-h-12 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><Phone className="h-4 w-4 shrink-0" aria-hidden="true" />Call</a>
        <a href="#rfq" className="ds-button ds-button-primary min-h-12 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Get a quote</a>
      </div>
    </div>
  )
}
