export function Deployment() {
  return (
    <section id="process" aria-labelledby="deploy-heading" className="relative scroll-mt-24 overflow-hidden bg-secondary text-secondary-foreground">
      <div className="relative mx-auto max-w-[1360px] px-ds-md py-ds-2xl md:px-ds-xl lg:py-ds-3xl">
        <div data-reveal className="flex flex-col gap-ds-sm lg:flex-row lg:items-end lg:justify-between">
          <h2 id="deploy-heading" className="max-w-[16ch] font-sans text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-secondary-foreground md:text-[52px]">From your phone call to people on site.</h2>
          <p className="font-mono text-sm font-medium text-secondary-foreground/65">Four steps, same for every site.</p>
        </div>

        <div className="relative mt-ds-2xl">
          <div className="absolute inset-x-0 top-0 h-px bg-secondary-foreground/15" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-px overflow-hidden" aria-hidden="true">
            <div data-reveal className="jt-draw h-px w-full bg-primary" />
          </div>
          <ol data-stagger className="relative grid gap-y-ds-lg pt-ds-lg md:grid-cols-2 md:gap-x-ds-xl md:gap-y-ds-xl xl:grid-cols-4">
            <li data-reveal className="pr-ds-md">
              <span className="block font-mono text-sm font-semibold tabular-nums text-primary">01</span>
              <h3 className="mt-ds-xs font-sans text-xl font-bold leading-8 text-secondary-foreground md:text-2xl">You tell us what you need</h3>
              <p className="mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/70">Role, number of people, shift, location and start date.</p>
            </li>
            <li data-reveal className="pr-ds-md">
              <span className="block font-mono text-sm font-semibold tabular-nums text-primary">02</span>
              <h3 className="mt-ds-xs font-sans text-xl font-bold leading-8 text-secondary-foreground md:text-2xl">We shortlist and deploy</h3>
              <p className="mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/70">People are matched to your site, not sent in bulk.</p>
            </li>
            <li data-reveal className="pr-ds-md">
              <span className="block font-mono text-sm font-semibold tabular-nums text-primary">03</span>
              <h3 className="mt-ds-xs font-sans text-xl font-bold leading-8 text-secondary-foreground md:text-2xl">Supervisors follow up daily</h3>
              <p className="mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/70">Attendance is checked every shift with your in-charge.</p>
            </li>
            <li data-reveal className="pr-ds-md">
              <span className="block font-mono text-sm font-semibold tabular-nums text-primary">04</span>
              <h3 className="mt-ds-xs font-sans text-xl font-bold leading-8 text-secondary-foreground md:text-2xl">One desk sorts out issues</h3>
              <p className="mt-ds-xs font-sans text-base leading-7 text-secondary-foreground/70">Replacements and complaints go to one number.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
