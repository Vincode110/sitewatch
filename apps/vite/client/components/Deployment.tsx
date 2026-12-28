export function Deployment() {
  return (
    <section aria-labelledby="deploy-heading" className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-[1360px] px-ds-md py-ds-2xl md:px-ds-xl lg:py-ds-3xl">
        <h2 id="deploy-heading" className="max-w-[18ch] font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-secondary-foreground md:text-[56px]">From your phone call to people on site.</h2>

        <ol className="mt-ds-2xl grid gap-y-ds-xl md:grid-cols-2 xl:grid-cols-4">
          <li className="border-l border-secondary-foreground/20 pl-ds-lg pr-ds-md">
            <span className="block font-sans text-[88px] font-extrabold leading-none tracking-[-0.05em] text-primary">1</span>
            <h3 className="mt-ds-lg font-sans text-xl font-bold leading-7 text-secondary-foreground">You tell us what you need</h3>
            <p className="mt-ds-sm font-sans text-base leading-7 text-secondary-foreground/75">Role, number of people, shift, location and start date.</p>
          </li>
          <li className="border-l border-secondary-foreground/20 pl-ds-lg pr-ds-md">
            <span className="block font-sans text-[88px] font-extrabold leading-none tracking-[-0.05em] text-primary">2</span>
            <h3 className="mt-ds-lg font-sans text-xl font-bold leading-7 text-secondary-foreground">We shortlist and deploy</h3>
            <p className="mt-ds-sm font-sans text-base leading-7 text-secondary-foreground/75">People are matched to your site, not sent in bulk.</p>
          </li>
          <li className="border-l border-secondary-foreground/20 pl-ds-lg pr-ds-md">
            <span className="block font-sans text-[88px] font-extrabold leading-none tracking-[-0.05em] text-primary">3</span>
            <h3 className="mt-ds-lg font-sans text-xl font-bold leading-7 text-secondary-foreground">Supervisors follow up daily</h3>
            <p className="mt-ds-sm font-sans text-base leading-7 text-secondary-foreground/75">Attendance is checked every shift with your in-charge.</p>
          </li>
          <li className="border-l border-secondary-foreground/20 pl-ds-lg pr-ds-md">
            <span className="block font-sans text-[88px] font-extrabold leading-none tracking-[-0.05em] text-primary">4</span>
            <h3 className="mt-ds-lg font-sans text-xl font-bold leading-7 text-secondary-foreground">One desk sorts out issues</h3>
            <p className="mt-ds-sm font-sans text-base leading-7 text-secondary-foreground/75">Replacements and complaints go to one number.</p>
          </li>
        </ol>
      </div>
    </section>
  )
}
