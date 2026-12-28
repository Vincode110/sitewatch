import { useEffect } from "react"

/**
 * One IntersectionObserver for every [data-reveal] element on the page.
 * The hidden state only exists while <html> carries .js-reveal (CSS side),
 * so content stays visible if JS fails or the visitor prefers reduced motion.
 */
export function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!("IntersectionObserver" in window)) return

    root.classList.add("js-reveal")
    const targets = document.querySelectorAll("[data-reveal]")
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) el.setAttribute("data-shown", "true")
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute("data-shown", "true")
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    )
    targets.forEach((el) => {
      if (el.getAttribute("data-shown") !== "true") observer.observe(el)
    })

    return () => {
      observer.disconnect()
      root.classList.remove("js-reveal")
    }
  }, [])
}
