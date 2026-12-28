import { useRef, useState } from "react"
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, MessageCircle, Phone, Asterisk, Pause, Play } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { PHONE_TEL, WHATSAPP_DESK } from "../lib/contact"

const ease = [0.16, 1, 0.3, 1] as const

function TickerRow() {
  return (
    <div className="flex shrink-0 items-center">
      <span className="px-ds-lg font-sans text-3xl font-extrabold tracking-[-0.03em] text-primary-foreground md:text-5xl">Industrial manpower</span>
      <Asterisk className="h-8 w-8 text-primary-foreground/60" aria-hidden="true" />
      <span className="px-ds-lg font-sans text-3xl font-extrabold tracking-[-0.03em] text-primary-foreground md:text-5xl">Security guards</span>
      <Asterisk className="h-8 w-8 text-primary-foreground/60" aria-hidden="true" />
      <span className="px-ds-lg font-sans text-3xl font-extrabold tracking-[-0.03em] text-primary-foreground md:text-5xl">Housekeeping</span>
      <Asterisk className="h-8 w-8 text-primary-foreground/60" aria-hidden="true" />
      <span className="px-ds-lg font-sans text-3xl font-extrabold tracking-[-0.03em] text-primary-foreground md:text-5xl">Skilled staffing</span>
      <Asterisk className="h-8 w-8 text-primary-foreground/60" aria-hidden="true" />
      <span className="px-ds-lg font-sans text-3xl font-extrabold tracking-[-0.03em] text-primary-foreground md:text-5xl">Facility management</span>
      <Asterisk className="h-8 w-8 text-primary-foreground/60" aria-hidden="true" />
    </div>
  )
}

function Ticker() {
  const rowRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)

  useAnimationFrame((_, delta) => {
    if (paused || hovered || reduce) return
    const width = rowRef.current?.offsetWidth ?? 0
    if (!width) return
    let next = x.get() - delta * 0.04
    if (next <= -width) next += width
    x.set(next)
  })

  return (
    <div className="relative flex items-center overflow-hidden bg-primary" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="flex-1 overflow-hidden py-ds-md">
        <motion.div className="flex w-max" style={{ x }}>
          <div ref={rowRef}><TickerRow /></div>
          <div aria-hidden="true"><TickerRow /></div>
        </motion.div>
      </div>
      {!reduce && (
        <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label={paused ? "Play scrolling services" : "Pause scrolling services"} className="relative z-10 mr-ds-md flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:mr-ds-xl">
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: imageY }}
        initial={{ scale: 1.18 }}
        animate={{ scale: 1.02 }}
        transition={{ duration: 2.6, ease }}
      >
        <img
          src={assetPath("mercury-stock/adobe-stock-531836668-d1e677aa6205.jpg")}
          alt="Machine operator in a hard hat working at a lathe on a factory floor"
          width={1600}
          height={1067}
          className="h-full w-full object-cover object-[70%_center]"
          onError={(event) => { event.currentTarget.hidden = true }}
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-secondary via-secondary/85 to-secondary/10" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-secondary to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--secondary-foreground)_7%,transparent)_1px,transparent_1px)] bg-[size:120px_100%]" aria-hidden="true" />

      <motion.div style={{ y: copyY, opacity: copyOpacity }} className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-[1360px] items-end gap-ds-2xl px-ds-md pb-ds-2xl pt-ds-3xl md:px-ds-xl lg:grid-cols-12">
        <div className="lg:col-span-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2, ease }} className="flex items-center gap-ds-sm">
            <span className="h-px w-12 bg-primary" aria-hidden="true" />
            <p className="font-sans text-base font-semibold text-primary">Chandigarh · Mohali · Panchkula · Baddi</p>
          </motion.div>

          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)", y: 60 }}
            animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
          >
            <h1 className="mt-ds-lg max-w-[14ch] font-sans text-[48px] font-extrabold leading-[0.95] tracking-[-0.045em] text-secondary-foreground sm:text-7xl xl:text-[112px]">Workers, guards and housekeeping for your site.</h1>
          </motion.div>

          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 1.1, ease }} className="mt-ds-lg h-2 w-40 origin-left bg-primary" aria-hidden="true" />

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2, ease }}>
            <p className="mt-ds-lg max-w-[38rem] font-sans text-xl leading-8 text-secondary-foreground/80">JTNO Services supplies and supervises manpower for factories, warehouses and offices across the Tricity. You call one desk. We handle the rest.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.35, ease }} className="mt-ds-xl flex flex-col gap-ds-sm sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#rfq" className="ds-button ds-button-primary group min-h-14 px-ds-xl text-base shadow-[0_12px_40px_-8px_color-mix(in_srgb,var(--primary)_60%,transparent)] transition-transform duration-300 hover:-translate-y-0.5">
              Get a quote
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href={WHATSAPP_DESK} target="_blank" rel="noopener noreferrer" className="ds-button min-h-14 border-secondary-foreground/40 px-ds-lg text-base text-secondary-foreground backdrop-blur-sm transition-colors duration-300 hover:border-secondary-foreground hover:bg-secondary-foreground/10">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp us
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60, rotate: 3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 1.5, ease }}
          className="hidden lg:col-span-4 lg:block"
        >
          <div className="rounded-md bg-background p-ds-lg text-foreground shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-ds-sm">
              <span className="relative flex h-3 w-3" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-success" />
              </span>
              <p className="font-sans text-sm font-semibold text-foreground">Operations desk</p>
            </div>
            <p className="mt-ds-md font-sans text-2xl font-extrabold leading-tight tracking-[-0.02em] text-foreground">To get a quote, have these four details ready.</p>
            <ul className="mt-ds-md flex flex-wrap gap-ds-xs">
              <li className="rounded-sm bg-muted px-ds-sm py-ds-xs font-mono text-xs text-foreground">Service</li>
              <li className="rounded-sm bg-muted px-ds-sm py-ds-xs font-mono text-xs text-foreground">Headcount</li>
              <li className="rounded-sm bg-muted px-ds-sm py-ds-xs font-mono text-xs text-foreground">Site</li>
              <li className="rounded-sm bg-muted px-ds-sm py-ds-xs font-mono text-xs text-foreground">Shift</li>
            </ul>
            <a href={PHONE_TEL} aria-label="Call the operations desk on +91 98782 48117" className="mt-ds-lg flex items-center justify-between border-t border-border pt-ds-md font-mono text-lg tabular-nums text-foreground hover:underline">
              +91 98782 48117
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <Ticker />
    </section>
  )
}
