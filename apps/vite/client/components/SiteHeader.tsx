export function PreviewRibbon() {
  return (
    <aside aria-label="Preview notice" className="bg-secondary text-secondary-foreground">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-ds-xs px-ds-md py-ds-sm sm:flex-row sm:items-center sm:justify-between md:px-ds-xl">
        <p className="font-mono text-xs leading-5 tracking-wide">Custom concept preview prepared for JTNO Services by Vineet, Panchkula</p>
        <p className="font-mono text-xs leading-5 tracking-wide text-secondary-foreground/75">Sample design, not the live website</p>
      </div>
    </aside>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-ds-md px-ds-md py-ds-md md:px-ds-xl">
        <a href="#top" className="flex min-h-11 flex-col justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          <span className="font-sans text-xl font-extrabold leading-6 tracking-[-0.02em] text-foreground">JTNO SERVICES</span>
          <span className="font-sans text-xs leading-4 text-muted-foreground">Manpower, security and facilities</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-ds-xs lg:flex">
          <a href="#services" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">Services</a>
          <a href="#why" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">Why JTNO</a>
          <a href="#process" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">How it works</a>
          <a href="#locations" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">Locations</a>
          <a href="#contact" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">Contact</a>
        </nav>
        <a href="#rfq" className="ds-button ds-button-secondary min-h-11 shrink-0 px-ds-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Get a quote</a>
      </div>
      <nav aria-label="Mobile" className="border-t border-border lg:hidden">
        <div className="flex gap-ds-sm overflow-x-auto px-ds-md py-ds-xs sm:justify-between sm:gap-ds-md">
          <a href="#services" className="flex min-h-11 shrink-0 items-center font-sans text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Services</a>
          <a href="#why" className="flex min-h-11 shrink-0 items-center font-sans text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Why JTNO</a>
          <a href="#process" className="flex min-h-11 shrink-0 items-center font-sans text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Process</a>
          <a href="#locations" className="flex min-h-11 shrink-0 items-center font-sans text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Locations</a>
          <a href="#contact" className="flex min-h-11 shrink-0 items-center font-sans text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Contact</a>
        </div>
      </nav>
    </header>
  )
}
