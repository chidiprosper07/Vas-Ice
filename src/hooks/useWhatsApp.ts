import { useCallback } from 'react'
import { toast } from 'sonner'
import {
  buildSupportMessage,
  openWhatsApp,
  WHATSAPP_DISABLED_MESSAGE,
} from '@/services/whatsapp'

/** Central helper for all WhatsApp interactions, with a clear fallback message. */
export function useWhatsApp() {
  const send = useCallback((message: string) => {
    const opened = openWhatsApp(message)
    if (!opened) {
      toast.error(WHATSAPP_DISABLED_MESSAGE, { duration: 6000 })
    }
    return opened
  }, [])

  const chatSupport = useCallback(
    (context?: string) => send(buildSupportMessage(context)),
    [send],
  )

  return { send, chatSupport }
}
