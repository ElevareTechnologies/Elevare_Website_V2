'use client'
import { MessageCircle } from 'lucide-react'

export default function WhatsApp() {
  return (
    <a
      href="https://wa.me/919999999999"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-13 h-13 w-[52px] h-[52px] bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 group"
    >
      <MessageCircle size={24} className="text-white fill-white" />
      <span className="absolute right-14 bg-[#0d1628] text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
        Chat on WhatsApp
      </span>
    </a>
  )
}
