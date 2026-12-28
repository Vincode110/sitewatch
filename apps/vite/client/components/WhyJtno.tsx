import { assetPath } from "../lib/assetPath"

export function WhyJtno() {
  return (
    <section id="why" className="scroll-mt-28 border-t border-border bg-muted">
      <div className="mx-auto grid max-w-[1360px] gap-ds-2xl px-ds-md py-ds-2xl md:px-ds-xl lg:grid-cols-12 lg:py-ds-3xl">
        <div data-reveal className="lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden rounded-sm border border-border bg-accent lg:w-[86%]">
            <img src={assetPath("mercury-stock/adobe-stock-367588774-5ab3e802e27e.jpg")} alt="Supervisor checking a printed sheet against stock in a warehouse aisle" width={800} height={1000} loading="lazy" decoding="async" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true }} />
          </div>
          <div className="relative -mt-ds-xl ml-auto aspect-square w-[56%] overflow-hidden rounded-sm border-4 border-muted bg-accent">
            <img src={assetPath("mercury-stock/adobe-stock-482692295-06a913ee217f.jpg")} alt="Uniformed security guard on duty speaking on a two-way radio" width={800} height={1000} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" onError={(event) => { event.currentTarget.hidden = true }} />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-ds-xl">
          <div data-reveal>
            <h2 className="font-sans text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground md:text-[56px]">Sending people is easy. Keeping a site running is the job.</h2>
            <p className="mt-ds-lg max-w-[36rem] font-sans text-lg leading-8 text-muted-foreground">Most vendor trouble starts after the first week. This is what we do once our people are on your floor.</p>
          </div>

          <div className="mt-ds-xl grid gap-x-ds-xl sm:grid-cols-2">
            <div data-reveal className="border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground">We visit before we deploy</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Role, headcount, shift and site conditions are confirmed with you first.</p>
            </div>
            <div data-reveal className="border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground">Planned per site</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">A gate post, a packing line and an office floor need different people.</p>
            </div>
            <div data-reveal className="border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground">Papers kept in order</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Worker records and deployment documents are ready when HR or admin asks.</p>
            </div>
            <div data-reveal className="border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground">Daily attendance follow-up</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Supervisors check attendance and stay in touch with your site in-charge.</p>
            </div>
            <div data-reveal className="border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground">One number for problems</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Absences, replacements and complaints go to one desk, not a chain of contacts.</p>
            </div>
            <div data-reveal className="border-t-2 border-foreground py-ds-lg">
              <h3 className="font-sans text-xl font-bold leading-7 text-foreground">Based in Chandigarh</h3>
              <p className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Offices in Sector 34A and Industrial Area Phase 2. You can meet us in person.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
