import { SITE } from '@/config/site'
import { formatNaira } from '@/lib/format'
import type { CartItem, CustomerDetails } from '@/types'

/**
 * Business WhatsApp number, configured through the VITE_WHATSAPP_NUMBER
 * environment variable (international format, digits only).
 * The real number must be supplied by the business — never invent one.
 */
export const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')

export const isWhatsAppConfigured = WHATSAPP_NUMBER.length >= 10

export const WHATSAPP_DISABLED_MESSAGE =
  'WhatsApp ordering is not configured yet. Please set VITE_WHATSAPP_NUMBER to the business number.'

/** Builds a click-to-chat link with a properly encoded, prefilled message. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/**
 * Opens WhatsApp with the prefilled message.
 * Returns false when the business number has not been configured yet.
 */
export function openWhatsApp(message: string): boolean {
  if (!isWhatsAppConfigured) return false
  window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer')
  return true
}

export function buildOrderMessage(
  customer: CustomerDetails,
  items: CartItem[],
  total: number,
): string {
  const lines = items.map(
    (item, index) =>
      `${index + 1}. ${item.product.name} — ${item.quantity} × ${formatNaira(
        item.product.price,
      )} = ${formatNaira(item.product.price * item.quantity)}`,
  )

  const body = [
    `*New Order — ${SITE.name}*`,
    '',
    '*Items*',
    ...lines,
    '',
    `*Total:* ${formatNaira(total)}`,
    '',
    '*Customer Details*',
    `Name: ${customer.fullName}`,
    `Phone: ${customer.phone}`,
    `Delivery address: ${customer.address}`,
  ]

  if (customer.notes && customer.notes.trim()) {
    body.push(`Order notes: ${customer.notes.trim()}`)
  }

  body.push('', 'Please confirm availability and delivery. Thank you!')

  return body.join('\n').trim()
}

export function buildDistributorMessage(details: {
  fullName: string
  businessName: string
  email: string
  phone: string
  state: string
  city: string
  address: string
  businessType: string
  message?: string
}): string {
  return [
    `*Distributor Enquiry — ${SITE.name}*`,
    '',
    `Full name: ${details.fullName}`,
    `Business name: ${details.businessName}`,
    `Email: ${details.email}`,
    `Phone: ${details.phone}`,
    `State: ${details.state}`,
    `City: ${details.city}`,
    `Business address: ${details.address}`,
    `Type of business: ${details.businessType}`,
    details.message ? `Message: ${details.message}` : '',
    '',
    "I'd like to partner with Vas Ice Yoghurt as a distributor.",
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export function buildSupportMessage(context?: string): string {
  return [`Hello ${SITE.name}, I have a question about your yoghurt.`, context ?? '']
    .filter(Boolean)
    .join('\n')
    .trim()
}
