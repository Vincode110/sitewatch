import { useState, type FormEvent } from "react"
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react"
import { whatsappLink } from "../lib/contact"

const SERVICES = ["Industrial Manpower", "Skilled Staffing", "Security", "Housekeeping", "Facility Management"]
const HEADCOUNTS = ["1–10", "11–50", "51–200", "200+"]
const SHIFTS = ["Day", "Night", "Rotational", "Discuss on call"]

type Errors = Partial<Record<"services" | "headcount" | "location" | "shift" | "name" | "mobile", string>>

function normaliseMobile(value: string) {
  let digits = value.replace(/\D/g, "")
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2)
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1)
  return digits
}

const chip = "relative flex min-h-11 cursor-pointer items-center rounded-sm border border-input bg-card px-ds-md font-mono text-sm text-foreground transition-colors duration-150 hover:border-foreground has-[:checked]:border-secondary has-[:checked]:bg-secondary has-[:checked]:text-secondary-foreground has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring"

export function RfqForm() {
  const [services, setServices] = useState<string[]>([])
  const [headcount, setHeadcount] = useState("")
  const [location, setLocation] = useState("")
  const [shift, setShift] = useState("")
  const [name, setName] = useState("")
  const [mobile, setMobile] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [sentLink, setSentLink] = useState("")

  function toggleService(service: string) {
    setServices((prev) => (prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]))
    setErrors((prev) => ({ ...prev, services: undefined }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Errors = {}
    if (services.length === 0) next.services = "Select at least one service. You can pick more than one."
    if (!headcount) next.headcount = "Choose an approximate headcount. A rough range is enough."
    if (location.trim().length < 2) next.location = "Enter the town or area of the site, for example Baddi or Mohali."
    if (!shift) next.shift = "Choose a shift, or pick “Discuss on call”."
    if (name.trim().length < 2) next.name = "Enter your name so the desk knows whom to address."
    if (normaliseMobile(mobile).length !== 10) next.mobile = "Enter a 10-digit mobile number, for example 98765 43210."
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setSentLink("")
      const first = Object.keys(next)[0]
      document.getElementById(`rfq-${first}`)?.focus()
      return
    }
    const message = [
      "RFQ — JTNO Services website",
      "",
      `Service: ${services.join(", ")}`,
      `Headcount: ${headcount}`,
      `Work location: ${location.trim()}`,
      `Shift: ${shift}`,
      `Name: ${name.trim()}`,
      `Mobile: +91 ${normaliseMobile(mobile)}`,
      "",
      "Please contact me to discuss the requirement.",
    ].join("\n")
    const link = whatsappLink(message)
    setSentLink(link)
    window.open(link, "_blank", "noopener,noreferrer")
  }

  return (
    <section id="rfq" className="scroll-mt-24 border-b border-border bg-muted">
      <div className="mx-auto grid max-w-[1360px] gap-ds-xl px-ds-md py-ds-2xl md:px-ds-xl lg:grid-cols-12 lg:py-ds-3xl">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground">SECTION 05 — REQUEST FOR QUOTE</p>
          <h2 className="mt-ds-md font-sans text-3xl font-extrabold leading-tight tracking-[-0.025em] text-foreground md:text-[44px]">Tell us the requirement. We reply on WhatsApp.</h2>
          <p className="mt-ds-lg font-sans text-lg leading-8 text-muted-foreground">Answer four things. The operations desk gets one clear message.</p>
          <ol className="mt-ds-lg divide-y divide-border border-y border-border">
            <li className="py-ds-sm font-mono text-sm text-foreground">1. What service</li>
            <li className="py-ds-sm font-mono text-sm text-foreground">2. How many people</li>
            <li className="py-ds-sm font-mono text-sm text-foreground">3. Where the site is</li>
            <li className="py-ds-sm font-mono text-sm text-foreground">4. Which shift</li>
          </ol>
        </div>

        <form noValidate onSubmit={onSubmit} className="rounded-md border border-border bg-card lg:col-span-8">
          <div className="border-b border-border px-ds-md py-ds-sm md:px-ds-xl">
            <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground">FORM RFQ-01 · ALL FIELDS REQUIRED</p>
          </div>
          <div className="flex flex-col gap-ds-xl px-ds-md py-ds-xl md:px-ds-xl">
            <fieldset aria-describedby={errors.services ? "err-services" : undefined}>
              <legend className="font-sans text-base font-bold text-foreground">Service needed</legend>
              <p className="mt-ds-xs font-sans text-sm text-muted-foreground">Select one or more.</p>
              <div id="rfq-services" tabIndex={-1} className="mt-ds-sm flex flex-wrap gap-ds-sm focus:outline-none">
                {SERVICES.map((service, index) => (
                  <label key={service} className={chip}>
                    <input type="checkbox" className="sr-only" checked={services.includes(service)} onChange={() => toggleService(service)} data-index={index} />
                    {service}
                  </label>
                ))}
              </div>
              {errors.services && <p id="err-services" className="mt-ds-sm flex items-start gap-ds-xs font-sans text-sm text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{errors.services}</p>}
            </fieldset>

            <fieldset aria-describedby={errors.headcount ? "err-headcount" : undefined}>
              <legend className="font-sans text-base font-bold text-foreground">Approximate headcount</legend>
              <div id="rfq-headcount" tabIndex={-1} className="mt-ds-sm flex flex-wrap gap-ds-sm focus:outline-none">
                {HEADCOUNTS.map((value) => (
                  <label key={value} className={`${chip} tabular-nums`}>
                    <input type="radio" name="headcount" className="sr-only" checked={headcount === value} onChange={() => { setHeadcount(value); setErrors((p) => ({ ...p, headcount: undefined })) }} />
                    {value}
                  </label>
                ))}
              </div>
              {errors.headcount && <p id="err-headcount" className="mt-ds-sm flex items-start gap-ds-xs font-sans text-sm text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{errors.headcount}</p>}
            </fieldset>

            <div className="flex flex-col gap-ds-xs">
              <label htmlFor="rfq-location" className="font-sans text-base font-bold text-foreground">Work location</label>
              <input id="rfq-location" type="text" autoComplete="address-level2" placeholder="Baddi / Panchkula / Mohali" value={location} onChange={(e) => { setLocation(e.target.value); setErrors((p) => ({ ...p, location: undefined })) }} aria-invalid={!!errors.location} aria-describedby={errors.location ? "err-location" : undefined} className="ds-input min-h-12 w-full bg-card px-ds-md aria-[invalid=true]:border-destructive" />
              {errors.location && <p id="err-location" className="flex items-start gap-ds-xs font-sans text-sm text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{errors.location}</p>}
            </div>

            <fieldset aria-describedby={errors.shift ? "err-shift" : undefined}>
              <legend className="font-sans text-base font-bold text-foreground">Shift</legend>
              <div id="rfq-shift" tabIndex={-1} className="mt-ds-sm flex flex-wrap gap-ds-sm focus:outline-none">
                {SHIFTS.map((value) => (
                  <label key={value} className={chip}>
                    <input type="radio" name="shift" className="sr-only" checked={shift === value} onChange={() => { setShift(value); setErrors((p) => ({ ...p, shift: undefined })) }} />
                    {value}
                  </label>
                ))}
              </div>
              {errors.shift && <p id="err-shift" className="mt-ds-sm flex items-start gap-ds-xs font-sans text-sm text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{errors.shift}</p>}
            </fieldset>

            <div className="grid gap-ds-xl border-t border-border pt-ds-xl md:grid-cols-2 md:gap-ds-lg">
              <div className="flex flex-col gap-ds-xs">
                <label htmlFor="rfq-name" className="font-sans text-base font-bold text-foreground">Your name</label>
                <input id="rfq-name" type="text" autoComplete="name" placeholder="e.g. Harpreet Singh" value={name} onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })) }} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} className="ds-input min-h-12 w-full bg-card px-ds-md aria-[invalid=true]:border-destructive" />
                {errors.name && <p id="err-name" className="flex items-start gap-ds-xs font-sans text-sm text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{errors.name}</p>}
              </div>
              <div className="flex flex-col gap-ds-xs">
                <label htmlFor="rfq-mobile" className="font-sans text-base font-bold text-foreground">Mobile number</label>
                <input id="rfq-mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 98765 43210" value={mobile} onChange={(e) => { setMobile(e.target.value); setErrors((p) => ({ ...p, mobile: undefined })) }} aria-invalid={!!errors.mobile} aria-describedby={errors.mobile ? "err-mobile" : undefined} className="ds-input min-h-12 w-full bg-card px-ds-md tabular-nums aria-[invalid=true]:border-destructive" />
                {errors.mobile && <p id="err-mobile" className="flex items-start gap-ds-xs font-sans text-sm text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{errors.mobile}</p>}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-ds-md border-t border-border px-ds-md py-ds-lg md:flex-row md:items-center md:justify-between md:px-ds-xl">
            <p className="font-sans text-sm text-muted-foreground">Opens WhatsApp with your answers. Nothing is stored on this page.</p>
            <button type="submit" className="ds-button ds-button-primary min-h-12 px-ds-lg text-[15px]"><MessageCircle className="h-4 w-4" aria-hidden="true" />Send RFQ on WhatsApp</button>
          </div>

          <div aria-live="polite">
            {Object.keys(errors).some((k) => errors[k as keyof Errors]) && (
              <p className="border-t border-border px-ds-md py-ds-md font-sans text-sm text-destructive md:px-ds-xl">A few answers are missing. Check the notes under each field above.</p>
            )}
            {sentLink && (
              <div className="flex items-start gap-ds-sm border-t border-border px-ds-md py-ds-md md:px-ds-xl">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                <p className="font-sans text-sm leading-6 text-foreground">Your RFQ is ready in WhatsApp. Press send there to reach the operations desk. If WhatsApp did not open, <a href={sentLink} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">open it here</a>.</p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
