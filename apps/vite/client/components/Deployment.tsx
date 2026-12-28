export function Deployment() {
  return (
    <section aria-labelledby="deploy-heading" className="border-b border-border">
      <div className="mx-auto max-w-[1360px] px-ds-md py-ds-2xl md:px-ds-xl lg:py-ds-3xl">
        <div className="flex flex-col gap-ds-md md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground">SECTION 03 — PROCEDURE</p>
            <h2 id="deploy-heading" className="mt-ds-md font-sans text-3xl font-extrabold leading-tight tracking-[-0.025em] text-foreground md:text-[44px]">How deployment works.</h2>
          </div>
          <p className="max-w-[28rem] font-sans text-base leading-7 text-muted-foreground">The same four steps for every site, whether it is one guard post or a full production shift.</p>
        </div>

        <ol className="mt-ds-xl grid border-t-2 border-foreground md:grid-cols-2 xl:grid-cols-4">
          <li className="border-b border-border py-ds-lg md:pr-ds-lg xl:border-b-0 xl:border-r xl:pb-0">
            <p className="font-mono text-sm tabular-nums text-muted-foreground">STEP 1</p>
            <h3 className="mt-ds-md font-sans text-xl font-bold leading-7 tracking-[-0.01em] text-foreground">Tell us the requirement</h3>
            <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Role, number, shift, location, start date.</p>
            <p className="mt-ds-md font-mono text-xs text-muted-foreground">Input: your brief → Output: written requirement</p>
          </li>
          <li className="border-b border-border py-ds-lg md:border-l md:pl-ds-lg xl:border-b-0 xl:border-l-0 xl:border-r xl:pb-0 xl:pr-ds-lg">
            <p className="font-mono text-sm tabular-nums text-muted-foreground">STEP 2</p>
            <h3 className="mt-ds-md font-sans text-xl font-bold leading-7 tracking-[-0.01em] text-foreground">We shortlist and deploy</h3>
            <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Suitable candidates matched to the site.</p>
            <p className="mt-ds-md font-mono text-xs text-muted-foreground">Input: requirement → Output: people on site</p>
          </li>
          <li className="border-b border-border py-ds-lg md:pr-ds-lg xl:border-b-0 xl:border-r xl:pb-0 xl:pl-ds-lg">
            <p className="font-mono text-sm tabular-nums text-muted-foreground">STEP 3</p>
            <h3 className="mt-ds-md font-sans text-xl font-bold leading-7 tracking-[-0.01em] text-foreground">Supervisors track attendance</h3>
            <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Daily operating discipline.</p>
            <p className="mt-ds-md font-mono text-xs text-muted-foreground">Input: daily shift → Output: attendance followed up</p>
          </li>
          <li className="py-ds-lg md:border-l md:pl-ds-lg xl:border-l-0 xl:pb-0">
            <p className="flex items-center gap-ds-sm font-mono text-sm tabular-nums text-muted-foreground"><span className="h-2 w-2 bg-primary" aria-hidden="true" />STEP 4</p>
            <h3 className="mt-ds-md font-sans text-xl font-bold leading-7 tracking-[-0.01em] text-foreground">One desk for issues</h3>
            <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Replacement and escalation coordination.</p>
            <p className="mt-ds-md font-mono text-xs text-muted-foreground">Input: your call → Output: one owner for the issue</p>
          </li>
        </ol>
      </div>
    </section>
  )
}
