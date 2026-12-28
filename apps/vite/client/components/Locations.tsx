import { MapPin, MessageCircle, Phone } from "lucide-react"
import { Reveal } from "./Reveal"
import { LANDLINE_DISPLAY, LANDLINE_TEL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "../lib/contact"

export function Locations() {
  return (
    <section id="locations" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-[1360px] px-ds-md py-ds-2xl md:px-ds-xl lg:py-ds-3xl">
        <Reveal>
          <h2 className="max-w-[40rem] font-sans text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground md:text-[64px]">Find us in Chandigarh.</h2>
        </Reveal>

        <div className="mt-ds-xl grid gap-ds-xl md:grid-cols-2">
          <article className="flex flex-col border-t-2 border-foreground">
            <div className="flex items-center justify-between pt-ds-lg">
              <p className="font-sans text-sm font-semibold text-primary">Head office</p>
              <MapPin className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="flex flex-1 flex-col pb-ds-lg pt-ds-sm">
              <h3 className="font-sans text-3xl font-extrabold leading-tight tracking-[-0.02em] text-foreground">Sector 34A</h3>
              <address className="mt-ds-sm font-sans text-base not-italic leading-7 text-muted-foreground">SCO 218-219, Sector 34A, Chandigarh</address>
              <dl className="mt-ds-lg divide-y divide-border border-y border-border">
                <div className="flex justify-between gap-ds-md py-ds-sm"><dt className="font-mono text-sm text-muted-foreground">Office line</dt><dd className="font-mono text-sm tabular-nums text-foreground">{LANDLINE_DISPLAY}</dd></div>
                <div className="flex justify-between gap-ds-md py-ds-sm"><dt className="font-mono text-sm text-muted-foreground">Operations mobile</dt><dd className="font-mono text-sm tabular-nums text-foreground">{PHONE_DISPLAY}</dd></div>
              </dl>
              <div className="mt-ds-lg flex flex-wrap gap-ds-sm">
                <a href={LANDLINE_TEL} className="ds-button ds-button-secondary min-h-11 px-ds-md"><Phone className="h-4 w-4" aria-hidden="true" />Call office</a>
                <a href={whatsappLink("Hello JTNO operations desk (Sector 34A office), I have a requirement to discuss.")} target="_blank" rel="noopener noreferrer" className="ds-button ds-button-secondary min-h-11 px-ds-md"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp operations</a>
              </div>
            </div>
          </article>

          <article className="flex flex-col border-t-2 border-foreground">
            <div className="flex items-center justify-between pt-ds-lg">
              <p className="font-sans text-sm font-semibold text-primary">Industrial area</p>
              <MapPin className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="flex flex-1 flex-col pb-ds-lg pt-ds-sm">
              <h3 className="font-sans text-3xl font-extrabold leading-tight tracking-[-0.02em] text-foreground">Industrial Area Phase 2</h3>
              <address className="mt-ds-sm font-sans text-base not-italic leading-7 text-muted-foreground">Plot 733, Industrial Area Phase 2, Chandigarh</address>
              <dl className="mt-ds-lg divide-y divide-border border-y border-border">
                <div className="flex justify-between gap-ds-md py-ds-sm"><dt className="font-mono text-sm text-muted-foreground">Operations mobile</dt><dd className="font-mono text-sm tabular-nums text-foreground">{PHONE_DISPLAY}</dd></div>
                <div className="flex justify-between gap-ds-md py-ds-sm"><dt className="font-mono text-sm text-muted-foreground">Office line</dt><dd className="font-mono text-sm tabular-nums text-foreground">{LANDLINE_DISPLAY}</dd></div>
              </dl>
              <div className="mt-ds-lg flex flex-wrap gap-ds-sm">
                <a href={PHONE_TEL} className="ds-button ds-button-secondary min-h-11 px-ds-md"><Phone className="h-4 w-4" aria-hidden="true" />Call operations</a>
                <a href={whatsappLink("Hello JTNO operations desk (Industrial Area Phase 2), I have a requirement to discuss.")} target="_blank" rel="noopener noreferrer" className="ds-button ds-button-secondary min-h-11 px-ds-md"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp operations</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
