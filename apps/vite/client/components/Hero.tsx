import { ArrowRight, MessageCircle, Phone } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { PHONE_TEL, WHATSAPP_DESK } from "../lib/contact"

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
      <img
        src={assetPath("mercury-stock/adobe-stock-531836668-d1e677aa6205.jpg")}
        alt="Machine operator in a hard hat working at a lathe on a factory floor"
        width={1600}
        height={1067}
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
        onError={(event) => { event.currentTarget.hidden = true }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-secondary via-secondary/90 to-secondary/20" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-secondary to-transparent" aria-hidden="true" />

      <div className="mx-auto flex min-h-[640px] max-w-[1360px] flex-col justify-end px-ds-md pb-ds-2xl pt-ds-3xl md:px-ds-xl lg:min-h-[720px]">
        <p className="font-sans text-base font-semibold text-primary">Chandigarh · Mohali · Panchkula · Baddi</p>
        <h1 className="mt-ds-md max-w-[15ch] font-sans text-[44px] font-extrabold leading-[0.98] tracking-[-0.04em] text-secondary-foreground sm:text-7xl xl:text-[104px]">Workers, guards and housekeeping for your site.</h1>
        <p className="mt-ds-lg max-w-[38rem] font-sans text-xl leading-8 text-secondary-foreground/80">JTNO Services supplies and supervises manpower for factories, warehouses and offices across the Tricity. You call one desk. We handle the rest.</p>

        <div className="mt-ds-xl flex flex-col gap-ds-sm sm:flex-row sm:flex-wrap sm:items-center">
          <a href="#rfq" className="ds-button ds-button-primary min-h-14 px-ds-xl text-base">
            Get a quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={WHATSAPP_DESK} target="_blank" rel="noopener noreferrer" className="ds-button min-h-14 border-secondary-foreground/40 px-ds-lg text-base text-secondary-foreground hover:border-secondary-foreground">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp us
          </a>
          <a href={PHONE_TEL} className="flex min-h-14 items-center gap-ds-sm px-ds-md font-mono text-lg tabular-nums text-secondary-foreground hover:text-primary">
            <Phone className="h-4 w-4" aria-hidden="true" />
            +91 98782 48117
          </a>
        </div>
      </div>

      <div className="border-t border-secondary-foreground/15 bg-secondary">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 px-ds-md md:grid-cols-4 md:px-ds-xl">
          <a href="#services" className="border-b border-r border-secondary-foreground/15 py-ds-lg pr-ds-md font-sans text-lg font-bold text-secondary-foreground hover:text-primary md:border-b-0">Industrial manpower</a>
          <a href="#services" className="border-b border-secondary-foreground/15 py-ds-lg pl-ds-md font-sans text-lg font-bold text-secondary-foreground hover:text-primary md:border-b-0 md:border-r md:px-ds-md">Security guards</a>
          <a href="#services" className="border-r border-secondary-foreground/15 py-ds-lg pr-ds-md font-sans text-lg font-bold text-secondary-foreground hover:text-primary md:px-ds-md">Housekeeping</a>
          <a href="#services" className="py-ds-lg pl-ds-md font-sans text-lg font-bold text-secondary-foreground hover:text-primary">Facility management</a>
        </div>
      </div>
    </section>
  )
}
