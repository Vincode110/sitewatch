export const PHONE_DISPLAY = "+91 98782 48117"
export const LANDLINE_DISPLAY = "0172-5070601"
export const PHONE_TEL = "tel:+919878248117"
export const LANDLINE_TEL = "tel:+911725070601"
export const WHATSAPP_NUMBER = "919878248117"

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WHATSAPP_DESK = whatsappLink(
  "Hello JTNO operations desk, I would like to discuss a manpower / security requirement.",
)
