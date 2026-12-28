import { AlertCircle, MessageCircle, Send } from 'lucide-react'
import { buttonStyles } from '@/components/ui/Button'
import { chatLink } from '@/config/navigation'

/** WhatsApp and Telegram side by side. The chat opens with `text` already typed; the visitor presses send. */
export function ChatButtons({ text }: { text: string }) {
  const button = buttonStyles({ variant: 'outline', className: 'w-full px-3' })
  return (
    <div className="grid grid-cols-2 gap-2.5">
      <a href={chatLink('whatsapp', text)} target="_blank" rel="noopener noreferrer" className={button}>
        <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
      </a>
      <a href={chatLink('telegram', text)} target="_blank" rel="noopener noreferrer" className={button}>
        <Send className="h-4 w-4" aria-hidden="true" /> Telegram
      </a>
    </div>
  )
}

/**
 * What went wrong with a form. It stands right above the button, where the visitor is looking after pressing it: at the
 * top of a long form nobody on a phone would see it. When the form could not be sent, `chatText` offers the same words by
 * chat, so that nothing has to be typed twice.
 */
export function FormProblem({ text, chatText }: { text: string; chatText?: string }) {
  if (!text) return null
  return (
    <div className="mb-4 space-y-3">
      <p
        role="alert"
        className="flex items-start gap-2 rounded-xl border border-brand-red/40 bg-brand-red/10 p-3.5 text-sm font-semibold leading-relaxed text-brand-700 dark:text-red-300"
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{text}</span>
      </p>
      {chatText && <ChatButtons text={chatText} />}
    </div>
  )
}
