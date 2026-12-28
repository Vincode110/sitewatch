import { ArrowRight, MessageCircle } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { WHATSAPP_DESK } from "../lib/contact"

export function Hero() {
  return (
    <section id="top" className="border-b border-border">
      <div className="mx-auto grid max-w-[1360px] gap-ds-xl px-ds-md pb-ds-2xl pt-ds-xl md:px-ds-xl lg:grid-cols-12 lg:gap-ds-2xl lg:pb-ds-3xl lg:pt-ds-2xl">
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground">FILE 00 — OPERATIONS PARTNER · CHANDIGARH TRICITY</p>
          <h1 className="mt-ds-lg font-sans text-[42px] font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl xl:text-[76px]">Manpower and security, managed without drama.</h1>
          <p className="mt-ds-lg max-w-[34rem] font-sans text-lg leading-8 text-muted-foreground">Industrial staffing, security services, housekeeping and facility support for factories, warehouses and commercial sites across the Tricity region.</p>
          <div className="mt-ds-xl flex flex-col gap-ds-sm sm:flex-row sm:flex-wrap">
            <a href="#rfq" className="ds-button ds-button-primary min-h-12 px-ds-lg text-[15px]">
              Request a staffing quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={WHATSAPP_DESK} target="_blank" rel="noopener noreferrer" className="ds-button min-h-12 px-ds-md text-[15px] underline decoration-border underline-offset-4 hover:decoration-foreground">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp the operations desk
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-6 gap-ds-sm">
            <figure className="col-span-6 sm:col-span-4 sm:row-span-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-accent sm:aspect-auto sm:h-full sm:min-h-[460px]">
                <img src={assetPath("mercury-stock/adobe-stock-531836668-d1e677aa6205.jpg")} alt="Machine operator in a hard hat working at a lathe on a factory floor, seen from the side" width={1600} height={1067} className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true }} />
              </div>
              <figcaption className="mt-ds-xs font-mono text-xs text-muted-foreground">Fig. 01 — Production floor</figcaption>
            </figure>
            <figure className="col-span-3 sm:col-span-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-accent">
                <img src={assetPath("mercury-stock/adobe-stock-367588774-5ab3e802e27e.jpg")} alt="Supervisor reviewing a printed sheet against stock in a warehouse aisle" width={800} height={1000} className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true }} />
              </div>
              <figcaption className="mt-ds-xs font-mono text-xs text-muted-foreground">Fig. 02 — Roster check</figcaption>
            </figure>
            <figure className="col-span-3 sm:col-span-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-accent">
                <img src={assetPath("mercury-stock/adobe-stock-482692295-06a913ee217f.jpg")} alt="Uniformed security professional on duty, speaking on a two-way radio" width={800} height={1000} className="absolute inset-0 h-full w-full object-cover object-top" onError={(event) => { event.currentTarget.hidden = true }} />
              </div>
              <figcaption className="mt-ds-xs font-mono text-xs text-muted-foreground">Fig. 03 — Site security</figcaption>
            </figure>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-card">
        <ul className="mx-auto flex max-w-[1360px] flex-col divide-y divide-border px-ds-md md:flex-row md:divide-x md:divide-y-0 md:px-ds-xl">
          <li className="flex items-center gap-ds-sm py-ds-md font-mono text-sm text-foreground md:flex-1 md:pr-ds-lg"><span className="h-2 w-2 shrink-0 bg-primary" aria-hidden="true" />Sector 34A Office</li>
          <li className="flex items-center gap-ds-sm py-ds-md font-mono text-sm text-foreground md:flex-1 md:px-ds-lg"><span className="h-2 w-2 shrink-0 bg-secondary" aria-hidden="true" />Industrial Area Phase 2 Presence</li>
          <li className="flex items-center gap-ds-sm py-ds-md font-mono text-sm text-foreground md:flex-1 md:pl-ds-lg"><span className="h-2 w-2 shrink-0 bg-secondary" aria-hidden="true" />One operations desk</li>
        </ul>
      </div>
    </section>
  )
}
