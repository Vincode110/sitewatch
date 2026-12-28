import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { assetPath } from "../lib/assetPath"
import { Reveal } from "./Reveal"

export function WhyJtno() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bigY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const smallY = useTransform(scrollYProgress, [0, 1], [140, -120])
  const bandX = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"])

  return (
    <section ref={ref} id="why" className="relative scroll-mt-24 overflow-hidden border-t border-border bg-muted">
      <motion.div style={{ x: bandX }} className="pointer-events-none absolute left-0 top-ds-xl whitespace-nowrap" aria-hidden="true">
        <span className="font-sans text-[220px] font-extrabold leading-none tracking-[-0.06em] text-foreground/[0.04]">One desk. Every shift.</span>
      </motion.div>

      <div className="relative mx-auto grid max-w-[1360px] gap-ds-2xl px-ds-md py-ds-2xl md:px-ds-xl lg:grid-cols-12 lg:py-ds-3xl">
        <div className="relative lg:col-span-5">
          <motion.div style={{ y: bigY }} className="relative aspect-[4/5] overflow-hidden rounded-md bg-accent shadow-[0_40px_80px_-30px_rgba(0,0,0,0.4)] lg:w-[84%]">
            <img src={assetPath("mercury-stock/adobe-stock-367588774-5ab3e802e27e.jpg")} alt="Supervisor checking a printed sheet against stock in a warehouse aisle" width={800} height={1000} className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true }} />
          </motion.div>
          <motion.div style={{ y: smallY }} className="relative -mt-ds-3xl ml-auto aspect-square w-[56%] overflow-hidden rounded-md border-8 border-muted bg-accent shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)]">
            <img src={assetPath("mercury-stock/adobe-stock-482692295-06a913ee217f.jpg")} alt="Uniformed security guard on duty speaking on a two-way radio" width={800} height={1000} className="absolute inset-0 h-full w-full object-cover object-top" onError={(event) => { event.currentTarget.hidden = true }} />
          </motion.div>
        </div>

        <div className="lg:col-span-7 lg:pl-ds-xl">
          <Reveal>
            <h2 className="font-sans text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground md:text-[64px]">Sending people is easy. Keeping a site running is the job.</h2>
            <p className="mt-ds-lg max-w-[36rem] font-sans text-lg leading-8 text-muted-foreground">Most vendor trouble starts after the first week. This is what we do once our people are on your floor.</p>
          </Reveal>

          <div className="mt-ds-xl grid gap-x-ds-xl sm:grid-cols-2">
            <Reveal delay={0} className="group border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground transition-colors duration-300 group-hover:text-primary">We visit before we deploy</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Role, headcount, shift and site conditions are confirmed with you first.</p>
            </Reveal>
            <Reveal delay={0.1} className="group border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground transition-colors duration-300 group-hover:text-primary">Planned per site</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">A gate post, a packing line and an office floor need different people.</p>
            </Reveal>
            <Reveal delay={0.05} className="group border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground transition-colors duration-300 group-hover:text-primary">Papers kept in order</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Worker records and deployment documents are ready when HR or admin asks.</p>
            </Reveal>
            <Reveal delay={0.15} className="group border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground transition-colors duration-300 group-hover:text-primary">Daily attendance follow-up</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Supervisors check attendance and stay in touch with your site in-charge.</p>
            </Reveal>
            <Reveal delay={0.1} className="group border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground transition-colors duration-300 group-hover:text-primary">One number for problems</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Absences, replacements and complaints go to one desk, not a chain of contacts.</p>
            </Reveal>
            <Reveal delay={0.2} className="group border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground transition-colors duration-300 group-hover:text-primary">Based in Chandigarh</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Offices in Sector 34A and Industrial Area Phase 2. You can meet us in person.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
