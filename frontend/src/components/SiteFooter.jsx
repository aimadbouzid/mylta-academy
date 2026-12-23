import { Link } from 'react-router-dom'
import { Instagram, Facebook } from 'lucide-react'
import Logo from './Logo'
import { useLanguage } from '../context/LanguageContext'

// Pied de page du site, sur bande sombre. `onIntroVideo` est facultatif : le
// lien « Vidéo de présentation » n'apparaît que sur les pages qui savent l'ouvrir.
export default function SiteFooter({ onIntroVideo }) {
  const { t } = useLanguage()
  return (
    <footer className="dark sec-ink pt-16 lg:pt-20 pb-8">
      <div className="section-container grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Logo size="lg" theme="dark" />
          </div>
          <p className="text-sm font-medium text-academy-textMain/60 max-w-sm leading-relaxed">
            {t('landing.footer_desc')}
          </p>
        </div>
        
        <div>
          <h4 className="font-display font-bold text-academy-textMain mb-5 uppercase tracking-wider text-sm">{t('landing.follow_us')}</h4>
          <ul className="space-y-4">
            <li>
              <a href="https://instagram.com/mylta_academy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-academy-textMain/60 hover:text-pink-500 transition-colors font-medium group">
                <div className="p-2 rounded-lg bg-white/5 dark:bg-academy-surfaceDark/5 border border-academy-border/50 group-hover:bg-pink-500/10 group-hover:border-pink-500/30 transition-colors">
                  <Instagram size={16} />
                </div>
                @mylta_academy
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/profile.php?id=61584816975460" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-academy-textMain/60 hover:text-blue-500 transition-colors font-medium group">
                <div className="p-2 rounded-lg bg-white/5 dark:bg-academy-surfaceDark/5 border border-academy-border/50 group-hover:bg-blue-500/10 group-hover:border-blue-500/30 transition-colors">
                  <Facebook size={16} />
                </div>
                Mylta Academy
              </a>
            </li>
            <li>
              <a href="https://tiktok.com/@mylta_academy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-academy-textMain/60 hover:text-white transition-colors font-medium group">
                <div className="p-2 rounded-lg bg-white/5 dark:bg-academy-surfaceDark/5 border border-academy-border/50 group-hover:bg-white/10 group-hover:border-white/30 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.97-5.824 2.864 2.864 0 0 0-1.467.247c-.506.241-.951.621-1.284 1.094-.334.472-.544 1.018-.607 1.574V15.42a4.4 4.4 0 0 1-1.391 3.23 4.407 4.407 0 0 1-3.149 1.258 4.408 4.408 0 0 1-3.23-1.392 4.408 4.408 0 0 1-1.258-3.148 4.4 4.4 0 0 1 1.391-3.231 4.408 4.408 0 0 1 3.149-1.258c.196 0 .391.013.585.039v3.029a1.365 1.365 0 0 0-.585-.13c-.361 0-.707.143-.962.398a1.36 1.36 0 0 0-.398.963c0 .36.143.707.398.962a1.36 1.36 0 0 0 .962.398c.36 0 .707-.143.962-.398a1.36 1.36 0 0 0 .398-.962V.203h3.04a7.87 7.87 0 0 0 4.394 5.258v3.08a4.846 4.846 0 0 1-1.977-.855v-1.001z"/>
                  </svg>
                </div>
                @mylta_academy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-academy-textMain mb-5 uppercase tracking-wider text-sm">{t('landing.info')}</h4>
          <ul className="space-y-4">
            <li><Link to="/courses" className="text-sm text-academy-textMain/60 hover:text-academy-primary transition-colors font-medium">{t('landing.catalog')}</Link></li>
            {onIntroVideo && <li><button onClick={onIntroVideo} className="text-sm text-academy-textMain/60 hover:text-academy-primary transition-colors font-medium">{t('landing.intro_video')}</button></li>}
            <li><a href="https://wa.me/213795103743" target="_blank" rel="noopener noreferrer" className="text-sm text-academy-textMain/60 hover:text-academy-primary transition-colors font-medium">Contact WhatsApp</a></li>
          </ul>
        </div>
      </div>
      
      <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-academy-border/60 text-xs font-medium text-academy-textMain/40">
        <p>© {new Date().getFullYear()} Mylta Academy. {t('common.all_rights')}</p>
        <div className="flex gap-6">
          <Link to="/terms" className="hover:text-academy-textMain transition-colors">{t('landing.terms')}</Link>
          <Link to="/privacy" className="hover:text-academy-textMain transition-colors">{t('landing.privacy')}</Link>
        </div>
      </div>
    </footer>
  )
}
