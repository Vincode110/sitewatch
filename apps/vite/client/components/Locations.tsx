import { ArrowUpRight, MapPin } from "lucide-react"

const MAPS_HEAD = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("JTNO Services, SCO 218-219, Sector 34A, Chandigarh")
const MAPS_IND = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("JTNO Services, Plot 733, Industrial Area Phase 2, Chandigarh")

export function Locations() {
  return (
    <section id="locations" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-[1360px] px-ds-md py-ds-2xl md:px-ds-xl lg:py-ds-3xl">
        <div data-reveal className="flex flex-col gap-ds-xs sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-[40rem] font-sans text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-foreground md:text-[56px]">Find us in Chandigarh.</h2>
          <p className="hidden font-mono text-sm font-medium text-muted-foreground sm:block">Sector 34A · Industrial Area Phase 2</p>
        </div>

        <div className="mt-ds-xl grid gap-ds-lg md:grid-cols-2 md:gap-ds-xl">
          <article data-reveal className="group flex flex-col border-t-2 border-foreground pt-ds-lg">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Head office</p>
              <MapPin className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <h3 className="mt-ds-sm font-sans text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground">Sector 34A</h3>
            <address className="mt-ds-xs font-sans text-base not-italic leading-7 text-muted-foreground">SCO 218-219, Sector 34A, Chandigarh</address>
            <a
              href={MAPS_HEAD}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open in Google Maps: Sector 34A office, Chandigarh"
              className="mt-ds-md inline-flex min-h-11 w-fit items-center gap-ds-xs font-sans text-sm font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </article>

          <article data-reveal className="group flex flex-col border-t-2 border-foreground pt-ds-lg">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Industrial area</p>
              <MapPin className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <h3 className="mt-ds-sm font-sans text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground">Industrial Area Phase 2</h3>
            <address className="mt-ds-xs font-sans text-base not-italic leading-7 text-muted-foreground">Plot 733, Industrial Area Phase 2, Chandigarh</address>
            <a
              href={MAPS_IND}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open in Google Maps: Industrial Area Phase 2 office, Chandigarh"
              className="mt-ds-md inline-flex min-h-11 w-fit items-center gap-ds-xs font-sans text-sm font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors duration-200 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
