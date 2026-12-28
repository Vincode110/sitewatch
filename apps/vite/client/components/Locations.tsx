import { MapPin, MessageCircle, Phone } from "lucide-react"
import { LANDLINE_DISPLAY, LANDLINE_TEL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "../lib/contact"

const MAPS_HEAD = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("JTNO Services, SCO 218-219, Sector 34A, Chandigarh")
const MAPS_IND = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("JTNO Services, Plot 733, Industrial Area Phase 2, Chandigarh")

export function Locations() {
  return (
    <section id="locations" className="scroll-mt-28 border-b border-border">
      <div className="mx-auto max-w-[1360px] px-ds-md py-ds-2xl md:px-ds-xl lg:py-ds-3xl">
        <h2 data-reveal className="max-w-[40rem] font-sans text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground md:text-[64px]">Find us in Chandigarh.</h2>

        <div className="mt-ds-xl grid gap-ds-xl md:grid-cols-2">
          <article data-reveal className="flex flex-col border-t-2 border-foreground">
            <div className="flex items-center justify-between pt-ds-lg">
              <p className="font-sans text-sm font-semibold text-muted-foreground">Head office</p>
              <MapPin className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="flex flex-1 flex-col pb-ds-lg pt-ds-sm">
              <h3 className="font-sans text-3xl font-extrabold leading-tight tracking-[-0.02em] text-foreground">Sector 34A</h3>
              <address className="mt-ds-sm font-sans text-base not-italic leading-7 text-muted-foreground">SCO 218-219, Sector 34A, Chandigarh</address>
              <a href={MAPS_HEAD} target="_blank" rel="noopener noreferrer" aria-label="Open in Google Maps: Sector 34A office, Chandigarh" className="mt-ds-sm inline-flex min-h-11 items-center gap-ds-xs font-sans text-sm font-semibold text-foreground underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                Open in Google Maps
              </a>
              <dl className="mt-ds-lg divide-y divide-border border-y border-border">
                <div className="flex justify-between gap-ds-md py-ds-sm"><dt className="font-mono text-sm text-muted-foreground">Office line</dt><dd className="font-mono text-sm tabular-nums text-foreground">{LANDLINE_DISPLAY}</dd></div>
                <div className="flex justify-between gap-ds-md py-ds-sm"><dt className="font-mono text-sm text-muted-foreground">Operations mobile</dt><dd className="font-mono text-sm tabular-nums text-foreground">{PHONE_DISPLAY}</dd></div>
              </dl>
              <div className="mt-ds-lg flex flex-wrap gap-ds-sm">
                <a href={LANDLINE_TEL} aria-label="Call the Sector 34A office line on 0172-5070601" className="ds-button ds-button-secondary min-h-11 px-ds-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><Phone className="h-4 w-4" aria-hidden="true" />Call</a>
                <a href={whatsappLink("Hello JTNO operations desk (Sector 34A office), I have a requirement to discuss.")} target="_blank" rel="noopener noreferrer" className="ds-button ds-button-secondary min-h-11 px-ds-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp us</a>
              </div>
            </div>
          </article>

          <article data-reveal className="flex flex-col border-t-2 border-foreground">
            <div className="flex items-center justify-between pt-ds-lg">
              <p className="font-sans text-sm font-semibold text-muted-foreground">Industrial area</p>
              <MapPin className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="flex flex-1 flex-col pb-ds-lg pt-ds-sm">
              <h3 className="font-sans text-3xl font-extrabold leading-tight tracking-[-0.02em] text-foreground">Industrial Area Phase 2</h3>
              <address className="mt-ds-sm font-sans text-base not-italic leading-7 text-muted-foreground">Plot 733, Industrial Area Phase 2, Chandigarh</address>
              <a href={MAPS_IND} target="_blank" rel="noopener noreferrer" aria-label="Open in Google Maps: Industrial Area Phase 2 office, Chandigarh" className="mt-ds-sm inline-flex min-h-11 items-center gap-ds-xs font-sans text-sm font-semibold text-foreground underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                Open in Google Maps
              </a>
              <dl className="mt-ds-lg divide-y divide-border border-y border-border">
                <div className="flex justify-between gap-ds-md py-ds-sm"><dt className="font-mono text-sm text-muted-foreground">Operations mobile</dt><dd className="font-mono text-sm tabular-nums text-foreground">{PHONE_DISPLAY}</dd></div>
                <div className="flex justify-between gap-ds-md py-ds-sm"><dt className="font-mono text-sm text-muted-foreground">Office line</dt><dd className="font-mono text-sm tabular-nums text-foreground">{LANDLINE_DISPLAY}</dd></div>
              </dl>
              <div className="mt-ds-lg flex flex-wrap gap-ds-sm">
                <a href={PHONE_TEL} aria-label="Call the operations mobile on +91 98782 48117" className="ds-button ds-button-secondary min-h-11 px-ds-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><Phone className="h-4 w-4" aria-hidden="true" />Call</a>
                <a href={whatsappLink("Hello JTNO operations desk (Industrial Area Phase 2), I have a requirement to discuss.")} target="_blank" rel="noopener noreferrer" className="ds-button ds-button-secondary min-h-11 px-ds-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp us</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
