import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }

    const desktopQuery = window.matchMedia("(min-width: 1024px)")
    function onDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false)
    }

    window.addEventListener("keydown", onKeyDown)
    desktopQuery.addEventListener("change", onDesktopChange)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      desktopQuery.removeEventListener("change", onDesktopChange)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex min-h-[68px] max-w-[1360px] items-center justify-between gap-ds-md px-ds-md md:px-ds-xl">
        <a href="#top" className="flex min-h-11 flex-col justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          <span className="font-sans text-lg font-bold leading-6 tracking-[-0.01em] text-foreground sm:text-xl">JTNO SERVICES</span>
          <span className="hidden font-sans text-xs leading-4 text-muted-foreground sm:block">Manpower · Security · Facilities</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-ds-xs lg:flex">
          <a href="#services" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">Services</a>
          <a href="#why" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">Why JTNO</a>
          <a href="#process" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">Process</a>
          <a href="#locations" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">Locations</a>
          <a href="#contact" className="flex min-h-11 items-center rounded-sm px-ds-md font-sans text-base font-semibold text-foreground hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring">Contact</a>
        </nav>
        <div className="flex shrink-0 items-center gap-ds-sm">
          <a href="#rfq" className="ds-button ds-button-secondary hidden min-h-11 shrink-0 px-ds-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex">Get a quote</a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border text-foreground transition-colors duration-150 hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="jt-menu border-t border-border bg-background lg:hidden">
          <div className="mx-auto max-w-[1360px] px-ds-md py-ds-sm md:px-ds-xl">
            <a href="#services" onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-border font-sans text-base font-semibold text-foreground last:border-b-0 focus-visible:outline-2 focus-visible:outline-ring">Services</a>
            <a href="#why" onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-border font-sans text-base font-semibold text-foreground last:border-b-0 focus-visible:outline-2 focus-visible:outline-ring">Why JTNO</a>
            <a href="#process" onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-border font-sans text-base font-semibold text-foreground last:border-b-0 focus-visible:outline-2 focus-visible:outline-ring">Process</a>
            <a href="#locations" onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-border font-sans text-base font-semibold text-foreground last:border-b-0 focus-visible:outline-2 focus-visible:outline-ring">Locations</a>
            <a href="#contact" onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-border font-sans text-base font-semibold text-foreground last:border-b-0 focus-visible:outline-2 focus-visible:outline-ring">Contact</a>
            <a href="#rfq" onClick={() => setOpen(false)} className="ds-button ds-button-primary my-ds-sm min-h-12 w-full text-base">Get a quote</a>
          </div>
        </nav>
      )}
    </header>
  )
}
