import { motion } from 'motion/react'
import { whatsappUrl } from '../data/site'
import { WhatsappIcon } from './BrandIcons'

/** Floating WhatsApp shortcut. Renders only when a WhatsApp number is configured. */
export function WhatsAppFab() {
  if (!whatsappUrl) return null
  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.4 }}
      className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full border border-line-strong bg-bg-2/90 pl-4 pr-4 text-fg shadow-[0_12px_32px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl transition-colors hover:border-accent-ink md:bottom-7 md:right-7"
    >
      <span className="text-[#25D366]">
        <WhatsappIcon size={22} />
      </span>
      <span className="hidden text-[14px] font-medium md:inline">Chat on WhatsApp</span>
    </motion.a>
  )
}
