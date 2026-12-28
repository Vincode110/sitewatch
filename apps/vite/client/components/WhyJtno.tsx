import { assetPath } from "../lib/assetPath"

export function WhyJtno() {
  return (
    <section id="why" className="scroll-mt-24 border-b border-border bg-background">
      <div className="mx-auto grid max-w-[1360px] gap-ds-2xl px-ds-md py-ds-2xl md:px-ds-xl lg:grid-cols-12 lg:py-ds-3xl">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-muted lg:w-[82%]">
            <img src={assetPath("mercury-stock/adobe-stock-367588774-5ab3e802e27e.jpg")} alt="Supervisor checking a printed sheet against stock in a warehouse aisle" width={800} height={1000} className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true }} />
          </div>
          <div className="relative -mt-ds-3xl ml-auto aspect-square w-[55%] overflow-hidden rounded-sm border-8 border-background bg-muted">
            <img src={assetPath("mercury-stock/adobe-stock-482692295-06a913ee217f.jpg")} alt="Uniformed security guard on duty speaking on a two-way radio" width={800} height={1000} className="absolute inset-0 h-full w-full object-cover object-top" onError={(event) => { event.currentTarget.hidden = true }} />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-ds-xl">
          <h2 className="font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground md:text-[56px]">Sending people is easy. Keeping a site running is the job.</h2>
          <p className="mt-ds-lg max-w-[36rem] font-sans text-lg leading-8 text-muted-foreground">Most vendor trouble starts after the first week. This is what we do once our people are on your floor.</p>

          <dl className="mt-ds-xl grid gap-x-ds-xl sm:grid-cols-2">
            <div className="border-t-2 border-foreground py-ds-lg">
              <dt className="font-sans text-xl font-bold leading-7 text-foreground">We visit before we deploy</dt>
              <dd className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Role, headcount, shift and site conditions are confirmed with you first.</dd>
            </div>
            <div className="border-t-2 border-foreground py-ds-lg">
              <dt className="font-sans text-xl font-bold leading-7 text-foreground">Planned per site</dt>
              <dd className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">A gate post, a packing line and an office floor need different people.</dd>
            </div>
            <div className="border-t border-border py-ds-lg">
              <dt className="font-sans text-xl font-bold leading-7 text-foreground">Papers kept in order</dt>
              <dd className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Worker records and deployment documents are ready when HR or admin asks.</dd>
            </div>
            <div className="border-t border-border py-ds-lg">
              <dt className="font-sans text-xl font-bold leading-7 text-foreground">Daily attendance follow-up</dt>
              <dd className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Supervisors check attendance and stay in touch with your site in-charge.</dd>
            </div>
            <div className="border-t border-border py-ds-lg">
              <dt className="font-sans text-xl font-bold leading-7 text-foreground">One number for problems</dt>
              <dd className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Absences, replacements and complaints go to one desk, not a chain of contacts.</dd>
            </div>
            <div className="border-t border-border py-ds-lg">
              <dt className="font-sans text-xl font-bold leading-7 text-foreground">Based in Chandigarh</dt>
              <dd className="mt-ds-sm font-sans text-base leading-7 text-muted-foreground">Offices in Sector 34A and Industrial Area Phase 2. You can meet us in person.</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
