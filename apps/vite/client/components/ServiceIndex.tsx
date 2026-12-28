import { useRef, useState, type KeyboardEvent } from "react"
import { MessageCircle } from "lucide-react"
import { whatsappLink } from "../lib/contact"

const services = [
  {
    no: "01",
    name: "Industrial Manpower",
    summary: "Trained manpower for factory and operational roles, coordinated through one desk.",
    suited: ["Manufacturing units and production lines", "Warehouses and dispatch yards", "Loading, packing and material handling"],
    expect: ["Requirement taken down by role, shift and site", "Workers placed against that requirement", "Attendance followed up through supervisors", "One desk to call for changes or issues"],
  },
  {
    no: "02",
    name: "Skilled & Semi-Skilled Staffing",
    summary: "Workers matched to the task, shift and site requirement.",
    suited: ["Machine and line operators", "Helpers and assistants to skilled staff", "Sites with mixed skill needs across shifts"],
    expect: ["Task and skill level discussed before shortlisting", "Candidates matched to the site, not sent in bulk", "Shift-wise coordination with your in-charge", "Replacement requests handled through the same desk"],
  },
  {
    no: "03",
    name: "Security Services",
    summary: "Uniformed guarding presence for sites, gates and premises.",
    suited: ["Factory gates and boundary points", "Warehouses and storage premises", "Offices and commercial buildings"],
    expect: ["Posts and timings agreed with your admin team", "Uniformed guards on duty at agreed points", "Attendance tracked shift by shift", "Escalation through one operations contact"],
  },
  {
    no: "04",
    name: "Corporate Housekeeping",
    summary: "Daily cleanliness and upkeep for offices and commercial premises.",
    suited: ["Corporate and branch offices", "Commercial floors and common areas", "Factory admin blocks and canteens"],
    expect: ["Areas and frequency listed before start", "Housekeeping staff assigned to your premises", "Daily upkeep followed up by supervisors", "Quality concerns raised with one desk"],
  },
  {
    no: "05",
    name: "Facility Management",
    summary: "Coordinated support for routine site operations and upkeep.",
    suited: ["Sites that need several services together", "Admin heads managing more than one vendor", "Commercial and industrial premises"],
    expect: ["Scope of support agreed in writing", "Manpower, security and upkeep under one coordination", "Routine follow-up with your site in-charge", "A single point for escalations"],
  },
]

export function ServiceIndex() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const current = services[active]

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % services.length
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + services.length) % services.length
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = services.length - 1
    else return
    event.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="services" className="scroll-mt-24 border-b border-border">
      <div className="mx-auto max-w-[1360px] px-ds-md py-ds-2xl md:px-ds-xl lg:py-ds-3xl">
        <div className="grid gap-ds-md border-b border-foreground pb-ds-lg lg:grid-cols-12">
          <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground lg:col-span-3">SECTION 01 — SERVICE INDEX</p>
          <h2 className="font-sans text-3xl font-extrabold leading-tight tracking-[-0.025em] text-foreground md:text-[44px] lg:col-span-6">Five services. One desk that answers for them.</h2>
          <p className="font-sans text-base leading-7 text-muted-foreground lg:col-span-3">Select a service to see who it suits and what you can expect on site.</p>
        </div>

        <div className="grid lg:grid-cols-12">
          <div role="tablist" aria-orientation="vertical" aria-label="Services" className="flex flex-col lg:col-span-5 lg:border-r lg:border-border">
            {services.map((service, index) => (
              <button
                key={service.no}
                ref={(el) => { tabRefs.current[index] = el }}
                id={`service-tab-${index}`}
                role="tab"
                type="button"
                aria-selected={active === index}
                aria-controls="service-panel"
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className="group relative flex min-h-16 w-full items-center gap-ds-lg border-b border-border py-ds-md pl-ds-md pr-ds-md text-left text-muted-foreground transition-colors duration-200 hover:bg-card hover:text-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-selected:bg-card aria-selected:text-foreground"
              >
                <span className="absolute inset-y-0 left-0 w-1 bg-primary opacity-0 transition-opacity duration-200 group-aria-selected:opacity-100" aria-hidden="true" />
                <span className="font-mono text-sm tabular-nums">{service.no}</span>
                <span className="font-sans text-lg font-bold leading-6 tracking-[-0.01em] md:text-xl">{service.name}</span>
              </button>
            ))}
          </div>

          <div id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${active}`} tabIndex={0} className="bg-card px-ds-md py-ds-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring md:px-ds-xl lg:col-span-7 lg:border-b lg:border-border">
            <div key={active} className="motion-safe:animate-[fade-in_200ms_ease-out]">
              <p className="font-mono text-sm tabular-nums text-muted-foreground">{`${current.no} / 05`}</p>
              <h3 className="mt-ds-sm font-sans text-2xl font-extrabold leading-tight tracking-[-0.02em] text-foreground md:text-3xl">{current.name}</h3>
              <p className="mt-ds-md max-w-[36rem] font-sans text-lg leading-8 text-foreground">{current.summary}</p>

              <div className="mt-ds-xl grid gap-ds-xl md:grid-cols-2">
                <div>
                  <h4 className="border-b border-border pb-ds-sm font-mono text-xs tracking-[0.12em] text-muted-foreground">BEST SUITED FOR</h4>
                  <ul className="divide-y divide-border">
                    {current.suited.map((item, index) => (
                      <li key={index} className="py-ds-sm font-sans text-base leading-7 text-foreground">{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="border-b border-border pb-ds-sm font-mono text-xs tracking-[0.12em] text-muted-foreground">WHAT YOU CAN EXPECT</h4>
                  <ol className="divide-y divide-border">
                    {current.expect.map((item, index) => (
                      <li key={index} className="flex gap-ds-sm py-ds-sm font-sans text-base leading-7 text-foreground"><span className="font-mono text-sm leading-7 tabular-nums text-muted-foreground">{`${index + 1}.`}</span>{item}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <a
                href={whatsappLink(`Hello JTNO operations desk, I would like to request: ${current.name}. Please contact me to discuss the requirement.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-button ds-button-secondary mt-ds-xl min-h-12 px-ds-lg"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Request this service
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
