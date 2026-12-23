import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSiteSettings } from '../context/SiteSettingsContext'
import { variante } from '../lib/abTest'
import { Timer, Sparkles, Flame, Gift, Megaphone, ArrowRight, X } from 'lucide-react'

export default function TopBanner() {
    const [config, setConfig] = useState(() => {
    const cached = localStorage.getItem('mylta_topBanner_cache')
    return cached ? JSON.parse(cached) : {
      isActive: true,
      text: "Formation IA & Montage Vidéo à Béjaïa — 12, 13 et 14 novembre, places limitées",
      icon: "sparkles",
      animation: "marquee",
      linkUrl: "/coaching-presentiel",
      linkText: "Réserver"
    }
  })
  const [isLoaded, setIsLoaded] = useState(true) // Start true if we have initial state
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)

  // Messages array combining config text and a 2nd text message
  const messages = config ? [
    config.text,
    config.text2 || "Formation IA & Montage Vidéo en présentiel — offre de lancement, places limitées"
  ] : []

  // Les réglages viennent du contexte partagé : ce composant refaisait un appel
  // /config/site que SiteSettingsProvider avait déjà effectué — même donnée,
  // requête en double sur chaque page.
  const { settings } = useSiteSettings()

  useEffect(() => {
    const banner = settings?.topBanner
    if (!banner) return
    setConfig(banner)
    localStorage.setItem('mylta_topBanner_cache', JSON.stringify(banner))
  }, [settings])

  // Test « prix caché » : la bannière annonce le tarif, elle ne peut pas
  // rester affichée au-dessus d'une page censée ne pas le montrer.
  if (!isLoaded || !config || !config.isActive) return null
  if (window.location.pathname.startsWith('/coaching-presentiel')
      && variante('prix', ['avec', 'sans']) === 'sans') return null

  // Determine icon
  const getIcon = () => {
    switch (config.icon) {
      case 'sparkles': return <Sparkles size={14} className="text-yellow-300 animate-pulse" />
      case 'flame': return <Flame size={14} className="text-orange-400 animate-pulse" />
      case 'gift': return <Gift size={14} className="text-pink-300 animate-bounce" />
      case 'megaphone': return <Megaphone size={14} className="text-white" />
      default: return null
    }
  }

  return (
    <div className="w-full flex justify-center bg-[#029c91] z-50 pointer-events-none overflow-hidden">
      <div className="w-full max-w-7xl h-[34px] sm:h-[38px] text-white flex items-center relative pointer-events-auto group overflow-hidden">

        {/* Background Text Layer (Spans full width for true marquee) */}
        <div className="absolute inset-0 flex items-center pointer-events-none">
          <div className={`${config.animation === 'marquee' ? 'animate-marquee-track' : 'w-full flex justify-center'} ${config.animation === 'pulse' ? 'animate-pulse' : ''} text-[12px] sm:text-[13px] font-semibold text-white/95`}>
            
            {/* First sequence */}
            <div className="flex items-center gap-12 px-6 whitespace-nowrap">
              <div className="flex items-center gap-2">
                {getIcon()}
                <span>{messages[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame size={14} className="text-orange-400 animate-pulse" />
                <span>{messages[1]}</span>
              </div>
            </div>

            {/* Second sequence for seamless loop */}
            {config.animation === 'marquee' && (
              <div className="flex items-center gap-12 px-6 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  {getIcon()}
                  <span>{messages[0]}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame size={14} className="text-orange-400 animate-pulse" />
                  <span>{messages[1]}</span>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Foreground Interactive Layer (Buttons) */}
        <div className="w-full px-1.5 sm:px-2 flex items-center justify-end relative z-10 pointer-events-none">
          {/* Link button */}
          {config.linkUrl && config.linkText && (
            <Link 
              to={config.linkUrl}
              className="pointer-events-auto inline-flex items-center gap-1.5 bg-white text-[#029c91] px-2.5 sm:px-3 py-1 rounded-md text-[11px] sm:text-[12px] font-bold hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              <span className="hidden sm:inline">{config.linkText}</span>
              <span className="inline sm:hidden">Go</span>
              <ArrowRight size={10} strokeWidth={3} />
            </Link>
          )}
        </div>

      </div>
    </div>
  )
}
