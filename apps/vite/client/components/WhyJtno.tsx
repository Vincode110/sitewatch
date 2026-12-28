import { Check } from "lucide-react"

export function WhyJtno() {
  return (
    <section id="why" className="scroll-mt-24 bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-[1360px] gap-ds-xl px-ds-md py-ds-2xl md:px-ds-xl lg:grid-cols-12 lg:py-ds-3xl">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs tracking-[0.14em] text-secondary-foreground/70">SECTION 02 — WHY JTNO</p>
          <h2 className="mt-ds-md font-sans text-3xl font-extrabold leading-tight tracking-[-0.025em] text-secondary-foreground md:text-[44px]">One accountable desk for daily operations.</h2>
          <p className="mt-ds-lg max-w-[26rem] font-sans text-base leading-7 text-secondary-foreground/80">Most vendor problems start after deployment. This is how we keep the work in order once people are on your site.</p>
        </div>

        <ol className="border-t border-secondary-foreground/25 lg:col-span-8">
          <li className="grid grid-cols-[2.5rem_1fr] gap-x-ds-md border-b border-secondary-foreground/25 py-ds-lg md:grid-cols-[3rem_1fr_1.2fr]">
            <span className="font-mono text-sm tabular-nums text-secondary-foreground/70">A.01</span>
            <h3 className="flex items-start gap-ds-sm font-sans text-lg font-bold leading-6 text-secondary-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />Requirement understood before deployment</h3>
            <p className="col-start-2 mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/80 md:col-start-3 md:mt-0">We confirm role, headcount, shift and site conditions with you first. Nobody is sent on guesswork.</p>
          </li>
          <li className="grid grid-cols-[2.5rem_1fr] gap-x-ds-md border-b border-secondary-foreground/25 py-ds-lg md:grid-cols-[3rem_1fr_1.2fr]">
            <span className="font-mono text-sm tabular-nums text-secondary-foreground/70">A.02</span>
            <h3 className="flex items-start gap-ds-sm font-sans text-lg font-bold leading-6 text-secondary-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />Site-specific manpower planning</h3>
            <p className="col-start-2 mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/80 md:col-start-3 md:mt-0">A gate post, a packing line and an office floor need different people. Planning is done per site.</p>
          </li>
          <li className="grid grid-cols-[2.5rem_1fr] gap-x-ds-md border-b border-secondary-foreground/25 py-ds-lg md:grid-cols-[3rem_1fr_1.2fr]">
            <span className="font-mono text-sm tabular-nums text-secondary-foreground/70">A.03</span>
            <h3 className="flex items-start gap-ds-sm font-sans text-lg font-bold leading-6 text-secondary-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />Documentation discipline</h3>
            <p className="col-start-2 mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/80 md:col-start-3 md:mt-0">Worker records and deployment papers are kept in order, so your HR and admin teams are not left chasing them.</p>
          </li>
          <li className="grid grid-cols-[2.5rem_1fr] gap-x-ds-md border-b border-secondary-foreground/25 py-ds-lg md:grid-cols-[3rem_1fr_1.2fr]">
            <span className="font-mono text-sm tabular-nums text-secondary-foreground/70">A.04</span>
            <h3 className="flex items-start gap-ds-sm font-sans text-lg font-bold leading-6 text-secondary-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />Attendance and supervisor coordination</h3>
            <p className="col-start-2 mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/80 md:col-start-3 md:mt-0">Supervisors follow up on attendance every day and stay in touch with your site in-charge.</p>
          </li>
          <li className="grid grid-cols-[2.5rem_1fr] gap-x-ds-md border-b border-secondary-foreground/25 py-ds-lg md:grid-cols-[3rem_1fr_1.2fr]">
            <span className="font-mono text-sm tabular-nums text-secondary-foreground/70">A.05</span>
            <h3 className="flex items-start gap-ds-sm font-sans text-lg font-bold leading-6 text-secondary-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />Single contact for replacements and escalations</h3>
            <p className="col-start-2 mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/80 md:col-start-3 md:mt-0">When someone is absent or a problem comes up, you call one desk. Not a chain of numbers.</p>
          </li>
          <li className="grid grid-cols-[2.5rem_1fr] gap-x-ds-md border-b border-secondary-foreground/25 py-ds-lg md:grid-cols-[3rem_1fr_1.2fr]">
            <span className="font-mono text-sm tabular-nums text-secondary-foreground/70">A.06</span>
            <h3 className="flex items-start gap-ds-sm font-sans text-lg font-bold leading-6 text-secondary-foreground"><Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />Local presence in Sector 34A and Industrial Area Phase 2</h3>
            <p className="col-start-2 mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/80 md:col-start-3 md:mt-0">Our office and industrial-area presence are both in Chandigarh. You can reach us in person.</p>
          </li>
        </ol>
      </div>
    </section>
  )
}
