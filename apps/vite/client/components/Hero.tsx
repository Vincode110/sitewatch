import { useState } from "react"
import { ArrowRight, Pause, Play } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { PHONE_TEL, WHATSAPP_DESK } from "../lib/contact"
import WhatsAppIcon from "./WhatsAppIcon"

const STRIP_ITEMS = [
  "Industrial manpower",
  "Skilled & semi-skilled staffing",
  "Security services",
  "Corporate housekeeping",
  "Facility management",
]

export function Hero() {
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const isPaused = paused || hovered

  return (
    <section id="top" className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid min-h-[540px] max-w-[1360px] lg:min-h-[640px] lg:grid-cols-12">
        <div className="order-1 flex flex-col justify-center px-ds-md py-ds-xl md:px-ds-xl md:py-ds-2xl lg:col-span-7 lg:py-ds-3xl">
          <h1 className="max-w-[14ch] font-sans text-[40px] font-bold leading-[0.98] tracking-[-0.03em] text-secondary-foreground sm:text-[56px] xl:text-[72px]">
            <span className="anim-line"><span>Workers, guards </span></span>
            <span className="anim-line"><span>and housekeeping </span></span>
            <span className="anim-line"><span>for your site.</span></span>
          </h1>

          <p className="anim-rise anim-delay-1 mt-ds-md font-mono text-sm font-semibold tracking-[0.01em] text-primary">Chandigarh · Mohali · Panchkula · Baddi</p>

          <p className="anim-rise anim-delay-2 mt-ds-md max-w-[34rem] font-sans text-lg leading-8 text-secondary-foreground/80">Manpower, security and housekeeping for factories, warehouses and offices across the Tricity. One desk handles it.</p>

          <div className="anim-rise anim-delay-3 mt-ds-lg flex flex-col gap-ds-sm sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#rfq" className="ds-button ds-button-primary min-h-12 px-ds-lg text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-foreground">
              Get a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={WHATSAPP_DESK} target="_blank" rel="noopener noreferrer" className="ds-button min-h-12 border-secondary-foreground/40 px-ds-lg text-base text-secondary-foreground hover:border-secondary-foreground hover:bg-secondary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              WhatsApp
            </a>
          </div>

          <div className="anim-rise anim-delay-4 mt-ds-xl border-t border-secondary-foreground/20 pt-ds-md">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary-foreground/60">Operations desk</p>
            <div className="mt-ds-xs flex flex-wrap items-baseline gap-x-ds-lg gap-y-ds-xs">
              <a href={PHONE_TEL} aria-label="Call the operations desk on +91 98782 48117" className="inline-flex min-h-12 items-center rounded-sm font-mono text-2xl font-semibold tracking-[-0.01em] tabular-nums text-secondary-foreground underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-[30px]">+91 98782 48117</a>
              <p className="font-sans text-sm leading-6 text-secondary-foreground/70">Mon–Sat, 10:00 am to 5:30 pm</p>
            </div>
          </div>
        </div>

        <div className="order-2 aspect-[16/10] min-h-[260px] overflow-hidden bg-accent lg:col-span-5 lg:aspect-auto lg:min-h-0">
          <img
            src={assetPath("mercury-stock/adobe-stock-531836668-d1e677aa6205.jpg")}
            alt="Machine operator in a hard hat working at a lathe on a factory floor"
            width={1600}
            height={1067}
            className="anim-settle h-full min-h-[260px] w-full object-cover object-[70%_center]"
            loading="eager"
            decoding="async"
            {...({ fetchpriority: "high" } as const)}
            onError={(event) => { event.currentTarget.hidden = true }}
          />
        </div>
      </div>

      <div
        className="relative flex items-center border-t border-secondary-foreground/20"
        onMouseEnter={() => {
          if (window.matchMedia("(hover: hover)").matches) setHovered(true)
        }}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={() => setHovered(false)}
      >
        <p className="sr-only">Services: Industrial manpower, Skilled and semi-skilled staffing, Security services, Corporate housekeeping, Facility management.</p>
        <div aria-hidden="true" className="min-w-0 flex-1 overflow-hidden py-ds-md">
          <div className={`jt-track flex w-max ${isPaused ? "jt-paused" : ""}`}>
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center">
                {STRIP_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-ds-md whitespace-nowrap pr-ds-md font-mono text-xs font-semibold uppercase tracking-[0.1em] text-secondary-foreground/85 sm:gap-ds-lg sm:pr-ds-lg sm:text-sm">
                    {item}
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (paused) {
              setPaused(false)
              setHovered(false)
            } else {
              setPaused(true)
            }
          }}
          aria-pressed={paused}
          aria-label={paused ? "Play moving services" : "Pause moving services"}
          className="mr-ds-md flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-secondary-foreground/30 text-secondary-foreground transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:mr-ds-lg"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </section>
  )
}
