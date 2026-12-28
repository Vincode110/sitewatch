import { useRef, useState, type KeyboardEvent } from "react"
import { ArrowUpRight, MessageCircle } from "lucide-react"
import { assetPath } from "../lib/assetPath"
import { whatsappLink } from "../lib/contact"

const services = [
  {
    name: "Industrial Manpower",
    image: "mercury-stock/adobe-stock-427491951-2af4e45cdb0c.jpg",
    alt: "Warehouse workers in safety vests and helmets moving goods from a forklift to shelving",
    summary: "Trained manpower for factory and operational roles, coordinated through one desk.",
    suited: ["Manufacturing units and production lines", "Warehouses and dispatch yards", "Loading, packing and material handling"],
    expect: ["Requirement taken down by role, shift and site", "Workers placed against that requirement", "Attendance followed up through supervisors", "One desk to call for changes or issues"],
  },
  {
    name: "Skilled & Semi-Skilled Staffing",
    image: "mercury-stock/adobe-stock-384395796-6bbd501c6771.jpg",
    alt: "Industrial worker operating equipment on a factory production line",
    summary: "Workers matched to the task, shift and site requirement.",
    suited: ["Machine and line operators", "Helpers and assistants to skilled staff", "Sites with mixed skill needs across shifts"],
    expect: ["Task and skill level discussed before shortlisting", "Candidates matched to the site, not sent in bulk", "Shift-wise coordination with your in-charge", "Replacement requests handled through the same desk"],
  },
  {
    name: "Security Services",
    image: "mercury-stock/adobe-stock-120772111-825765acf669.jpg",
    alt: "Uniformed security guard with a portable radio on duty outdoors",
    summary: "Uniformed guarding presence for sites, gates and premises.",
    suited: ["Factory gates and boundary points", "Warehouses and storage premises", "Offices and commercial buildings"],
    expect: ["Posts and timings agreed with your admin team", "Uniformed guards on duty at agreed points", "Attendance tracked shift by shift", "Escalation through one operations contact"],
  },
  {
    name: "Corporate Housekeeping",
    image: "mercury-stock/adobe-stock-405246134-05eb8f22b5a4.jpg",
    alt: "Housekeeping team cleaning a modern office during the day",
    summary: "Daily cleanliness and upkeep for offices and commercial premises.",
    suited: ["Corporate and branch offices", "Commercial floors and common areas", "Factory admin blocks and canteens"],
    expect: ["Areas and frequency listed before start", "Housekeeping staff assigned to your premises", "Daily upkeep followed up by supervisors", "Quality concerns raised with one desk"],
  },
  {
    name: "Facility Management",
    image: "mercury-stock/adobe-stock-1067527626-3a91344ad32e.jpg",
    alt: "Technicians checking the cooling system of a large building",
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
    <section id="services" className="relative scroll-mt-28 overflow-x-clip bg-background">
      <div className="relative mx-auto max-w-[1360px] px-ds-md py-ds-2xl md:px-ds-xl lg:py-ds-3xl">
        <div data-reveal className="grid gap-ds-md pb-ds-xl lg:grid-cols-12 lg:items-end">
          <h2 className="font-sans text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground md:text-[56px] lg:col-span-8">What we can put on your site.</h2>
          <p className="text-lg leading-8 text-muted-foreground lg:col-span-4">Choose a service to see who it suits and how it runs. You can combine several in one quote.</p>
        </div>

        <div data-reveal className="grid gap-ds-xl lg:grid-cols-12">
          <div role="tablist" aria-orientation="vertical" aria-label="Services" className="flex flex-col border-t-2 border-foreground lg:col-span-4">
            {services.map((service, index) => (
              <button
                key={service.name}
                ref={(el) => { tabRefs.current[index] = el }}
                id={`service-tab-${index}`}
                role="tab"
                type="button"
                aria-selected={active === index}
                aria-controls="service-panel"
                tabIndex={active === index ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className="group relative flex min-h-20 w-full items-center justify-between gap-ds-md border-b border-border py-ds-md pl-ds-lg pr-ds-md text-left text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-selected:text-foreground"
              >
                {active === index && (
                  <span className="absolute inset-y-0 left-0 w-1.5 bg-primary" aria-hidden="true" />
                )}
                <span className="font-sans text-xl font-bold leading-7 tracking-[-0.015em] md:text-2xl">{service.name}</span>
                <ArrowUpRight className="h-5 w-5 shrink-0 opacity-0 group-hover:opacity-60 group-aria-selected:text-primary group-aria-selected:opacity-100" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${active}`} tabIndex={0} className="grid overflow-hidden rounded-sm border border-secondary-foreground/15 bg-secondary text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:col-span-8 xl:grid-cols-2">
            <div key={current.image} className="tab-in relative min-h-[280px] overflow-hidden bg-accent xl:min-h-[520px]">
              <img
                src={assetPath(current.image)}
                alt={current.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>

            <div key={active} className="tab-in flex flex-col p-ds-lg md:p-ds-xl">
              <h3 className="font-sans text-2xl font-extrabold leading-tight tracking-[-0.025em] text-secondary-foreground md:text-3xl">{current.name}</h3>
              <p className="mt-ds-sm font-sans text-lg leading-8 text-secondary-foreground/80">{current.summary}</p>

              <h4 className="mt-ds-lg font-sans text-sm font-semibold text-primary">Good fit for</h4>
              <ul className="mt-ds-xs">
                {current.suited.map((item, index) => (
                  <li key={index} className="border-b border-secondary-foreground/15 py-ds-sm font-sans text-base leading-6 text-secondary-foreground">{item}</li>
                ))}
              </ul>

              <h4 className="mt-ds-lg font-sans text-sm font-semibold text-primary">How it runs</h4>
              <ol className="mt-ds-xs">
                {current.expect.map((item, index) => (
                  <li key={index} className="flex gap-ds-sm border-b border-secondary-foreground/15 py-ds-sm font-sans text-base leading-6 text-secondary-foreground/85"><span className="font-mono text-sm leading-6 tabular-nums text-secondary-foreground/60">{`0${index + 1}`}</span>{item}</li>
                ))}
              </ol>

              <a
                href={whatsappLink(`Hello JTNO operations desk, I would like to request: ${current.name}. Please contact me to discuss the requirement.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-button ds-button-primary mt-ds-xl min-h-12 self-start px-ds-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-foreground"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Request this service on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
