import { SITE } from '@/config/site'

export function formatNaira(amount: number): string {
  return `${SITE.currencySymbol}${amount.toLocaleString('en-NG')}`
}
