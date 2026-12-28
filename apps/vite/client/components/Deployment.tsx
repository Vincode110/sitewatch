import { motion } from "framer-motion"
import { Reveal } from "./Reveal"

const ease = [0.16, 1, 0.3, 1] as const

export function Deployment() {
  return (
    <section aria-labelledby="deploy-heading" className="relative overflow-hidden bg-secondary text-secondary-foreground">
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1360px] px-ds-md py-ds-2xl md:px-ds-xl lg:py-ds-3xl">
        <Reveal className="flex flex-col gap-ds-md lg:flex-row lg:items-end lg:justify-between">
          <h2 id="deploy-heading" className="max-w-[16ch] font-sans text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-secondary-foreground md:text-[64px]">From your phone call to people on site.</h2>
          <p className="max-w-[28rem] font-sans text-lg leading-8 text-secondary-foreground/70">The same four steps for every site, whether it is one guard post or a full production shift.</p>
        </Reveal>

        <div className="relative mt-ds-2xl">
          <div className="absolute inset-x-0 top-0 h-px bg-secondary-foreground/15" aria-hidden="true" />
          <motion.div
            className="absolute inset-x-0 top-0 h-[3px] origin-left bg-primary"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.8, ease }}
            aria-hidden="true"
          />
          <ol className="grid gap-y-ds-xl pt-ds-xl md:grid-cols-2 xl:grid-cols-4">
            <li>
              <Reveal delay={0.1} className="group pr-ds-lg">
                <span className="block font-sans text-[112px] font-extrabold leading-none tracking-[-0.06em] text-primary transition-transform duration-500 group-hover:-translate-y-2">1</span>
                <h3 className="mt-ds-lg font-sans text-2xl font-bold leading-8 text-secondary-foreground">You tell us what you need</h3>
                <p className="mt-ds-sm font-sans text-base leading-7 text-secondary-foreground/70">Role, number of people, shift, location and start date.</p>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.35} className="group pr-ds-lg">
                <span className="block font-sans text-[112px] font-extrabold leading-none tracking-[-0.06em] text-primary transition-transform duration-500 group-hover:-translate-y-2">2</span>
                <h3 className="mt-ds-lg font-sans text-2xl font-bold leading-8 text-secondary-foreground">We shortlist and deploy</h3>
                <p className="mt-ds-sm font-sans text-base leading-7 text-secondary-foreground/70">People are matched to your site, not sent in bulk.</p>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.6} className="group pr-ds-lg">
                <span className="block font-sans text-[112px] font-extrabold leading-none tracking-[-0.06em] text-primary transition-transform duration-500 group-hover:-translate-y-2">3</span>
                <h3 className="mt-ds-lg font-sans text-2xl font-bold leading-8 text-secondary-foreground">Supervisors follow up daily</h3>
                <p className="mt-ds-sm font-sans text-base leading-7 text-secondary-foreground/70">Attendance is checked every shift with your in-charge.</p>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.85} className="group pr-ds-lg">
                <span className="block font-sans text-[112px] font-extrabold leading-none tracking-[-0.06em] text-primary transition-transform duration-500 group-hover:-translate-y-2">4</span>
                <h3 className="mt-ds-lg font-sans text-2xl font-bold leading-8 text-secondary-foreground">One desk sorts out issues</h3>
                <p className="mt-ds-sm font-sans text-base leading-7 text-secondary-foreground/70">Replacements and complaints go to one number.</p>
              </Reveal>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
