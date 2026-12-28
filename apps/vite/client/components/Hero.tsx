import { ArrowRight, MessageCircle } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { PHONE_TEL, WHATSAPP_DESK } from "../lib/contact"

export function Hero() {
  return (
    <section id="top" className="bg-secondary text-secondary-foreground">
      <div className="mx-auto grid min-h-[560px] max-w-[1360px] lg:min-h-[640px] lg:grid-cols-12">
        <div className="order-1 flex flex-col justify-center px-ds-md py-ds-2xl md:px-ds-xl lg:col-span-7 lg:py-ds-3xl">
          <h1 className="max-w-[14ch] font-sans text-[40px] font-extrabold leading-[0.98] tracking-[-0.03em] text-secondary-foreground sm:text-[56px] xl:text-[76px]">
            <span className="anim-line"><span>Workers, guards </span></span>
            <span className="anim-line"><span>and housekeeping </span></span>
            <span className="anim-line"><span>for your site.</span></span>
          </h1>

          <p className="anim-rise anim-delay-1 mt-ds-md font-sans text-sm font-semibold text-primary">Chandigarh · Mohali · Panchkula · Baddi</p>

          <p className="anim-rise anim-delay-2 mt-ds-lg max-w-[38rem] font-sans text-lg leading-8 text-secondary-foreground/80">JTNO Services supplies and supervises manpower for factories, warehouses and offices across the Tricity. You call one desk. We handle the rest.</p>

          <div className="anim-rise anim-delay-3 mt-ds-xl flex flex-col gap-ds-sm sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#rfq" className="ds-button ds-button-primary min-h-14 px-ds-lg text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-foreground">
              Get a quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={WHATSAPP_DESK} target="_blank" rel="noopener noreferrer" className="ds-button min-h-14 border-secondary-foreground/40 px-ds-lg text-base text-secondary-foreground hover:border-secondary-foreground hover:bg-secondary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp us
            </a>
          </div>

          <div className="anim-rise anim-delay-4 mt-ds-xl border-t border-secondary-foreground/20 pt-ds-md">
            <p className="font-mono text-sm text-secondary-foreground/75">Operations desk</p>
            <div className="mt-ds-xs flex flex-col gap-ds-xs sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-ds-lg">
              <a href={PHONE_TEL} aria-label="Call the operations desk on +91 98782 48117" className="inline-flex min-h-12 w-fit items-center rounded-sm font-mono text-2xl tabular-nums text-secondary-foreground underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-[32px]">+91 98782 48117</a>
              <p className="font-sans text-base leading-7 text-secondary-foreground/75">Mon–Sat, 10:00 am to 5:30 pm</p>
            </div>

            <div className="mt-ds-md border-t border-secondary-foreground/20 pt-ds-md">
              <p className="font-mono text-sm text-secondary-foreground/75">Have these four details ready</p>
              <ul className="mt-ds-xs flex flex-wrap gap-x-ds-lg gap-y-ds-xs font-sans text-base font-semibold text-secondary-foreground">
                <li>Service</li>
                <li>Headcount</li>
                <li>Site</li>
                <li>Shift</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="order-2 aspect-[16/10] min-h-[280px] overflow-hidden bg-accent lg:col-span-5 lg:aspect-auto lg:min-h-0">
          <img
            src={assetPath("mercury-stock/adobe-stock-531836668-d1e677aa6205.jpg")}
            alt="Machine operator in a hard hat working at a lathe on a factory floor"
            width={1600}
            height={1067}
            className="anim-settle h-full min-h-[280px] w-full object-cover object-[70%_center]"
            loading="eager"
            decoding="async"
            onError={(event) => { event.currentTarget.hidden = true }}
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1360px]">
        <ul aria-label="Services offered" className="anim-rise anim-delay-4 flex flex-wrap items-center gap-x-ds-lg gap-y-ds-xs border-t border-secondary-foreground/20 px-ds-md py-ds-md font-sans text-sm font-semibold text-secondary-foreground/80 md:px-ds-xl">
          <li>Industrial manpower</li>
          <li>Skilled staffing</li>
          <li>Security services</li>
          <li>Corporate housekeeping</li>
          <li>Facility management</li>
        </ul>
      </div>
    </section>
  )
}
