import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, Star, CreditCard,
  Users, BookOpen, TrendingUp, ChevronRight, Sparkles, ChevronDown, ExternalLink,
  Instagram, Facebook, Download
} from 'lucide-react'
import Navbar from '../components/Navbar'
import SEOHead from '../components/SEOHead'
import CourseCard from '../components/CourseCard'
import UpcomingCourseCard from '../components/UpcomingCourseCard'
import UpcomingCourseModal from '../components/UpcomingCourseModal'
import LoginModal from '../components/LoginModal'
import PaymentModal from '../components/PaymentModal'
import FormationsHub from '../components/FormationsHub'
import FormationAd from '../components/FormationAd'
import Galerie from '../components/Galerie'
import InstagramFeed from '../components/InstagramFeed'
import Productions from '../components/Productions'
import Clients from '../components/Clients'
import IntroVideoModal from '../components/IntroVideoModal'
import UniversalVideoPlayer from '../components/UniversalVideoPlayer'
import Logo from '../components/Logo'
import { LoadingGrid, ErrorState } from '../components/LoadingSkeleton'
import { useSiteSettings } from '../context/SiteSettingsContext'
import { useCourses } from '../hooks/useCourses'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import api from '../api/axios'
import ReviewModal from '../components/ReviewModal'
import WelcomeChoice from '../components/WelcomeChoice'
import { Portable } from '../components/Ecran'
import { testimonialsData } from '../data/testimonialsData'

export default function LandingPage() {
  const { isAuthenticated } = useAuth()
  // Le bandeau des avis tourne sans fin : inutile tant qu'il est hors écran.
  const pisteAvis = useRef(null)
  const [avisIdx, setAvisIdx] = useState(0)
  const { t, currentLang } = useLanguage()
  const { courses, loading, error, refetch } = useCourses({})
  const [loginOpen,   setLoginOpen]   = useState(false)
  const [payModal,    setPayModal]    = useState(null)
  const [upcomingOpen, setUpcomingOpen] = useState(null)
  
  const landingData = t('landing_data') || {}
  const heroPhrases = landingData.hero_phrases || []

  const [siteSettings, setSiteSettings] = useState({
    hero: { phrases: heroPhrases, subtitle: '' }
  })
  const [randomTestimonials, setRandomTestimonials] = useState([])
  const [siteReviews, setSiteReviews] = useState([]) // avis laissés par les visiteurs
  const [reviewOpen, setReviewOpen] = useState(false)
  const [reviewThanks, setReviewThanks] = useState(false)
  useEffect(() => {
    api.get('/reviews').then(({ data }) => setSiteReviews(data.reviews || [])).catch(() => {})
  }, [])
  const allReviews = [
    ...siteReviews.map(r => ({ name: r.fullName, role: r.role, text: r.text, avatar: r.fullName.charAt(0).toUpperCase(), visitor: true })),
    ...randomTestimonials,
  ]

  useEffect(() => {
    // Mélange l'ordre des témoignages aléatoirement et en prend un sous-ensemble (ex: 10)
    const shuffled = [...testimonialsData].sort(() => Math.random() - 0.5).slice(0, 10)
    setRandomTestimonials(shuffled)
  }, [])

  // Réglages issus du contexte partagé plutôt qu'un second appel /config/site
  const { settings: sharedSettings } = useSiteSettings()
  useEffect(() => {
    if (sharedSettings) setSiteSettings(sharedSettings)
  }, [sharedSettings])

  const [introOpen,   setIntroOpen]   = useState(false)
  const featuredCourses = courses.slice(0, 3)

  const handleCloseIntro = () => {
    setIntroOpen(false)
  }

  const handleAccessClick = (course) => {
    if (!isAuthenticated) return setLoginOpen(true)
    setPayModal(course)
  }

  return (
    <>
      <SEOHead
        title="Formation Premium en Algérie"
        description="Formation IA & Montage Vidéo, les 12, 13 et 14 novembre à Béjaïa. Filmer, monter et utiliser l'IA sur smartphone. 3 jours en présentiel, 10 places."
        canonicalPath="/"
        ogImage="/og-formation.png"
      />

      <div className="min-h-screen bg-academy-surface overflow-hidden relative">
        <Navbar onLoginClick={() => setLoginOpen(true)} />

        {/* HERO SECTION */}
        <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-12 lg:pb-20">
          <div className="section-container relative flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
            <div className="flex-1 text-center lg:text-left">

              <h1 className="text-[30px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.25] mb-5 text-academy-textMain">
                {landingData.hero_title ? (
                  <>
                    {landingData.hero_title.split(' ').slice(0, -1).join(' ')}{' '}
                    <span className="text-academy-textMain">{landingData.hero_title.split(' ').pop()}</span>
                  </>
                ) : (
                  <>Les compétences d&apos;aujourd&apos;hui, le succès de <span className="text-gray-900 dark:text-academy-textMain">demain</span></>
                )}
              </h1>

              {/* Sous-titre */}
              <p className="text-[17px] sm:text-[18px] lg:text-[20px] text-[#4f4f4f] dark:text-academy-textMain/75 leading-[1.5] mb-8 max-w-xl mx-auto lg:mx-0">
                {landingData.hero_subtitle || siteSettings.hero?.subtitle || "L'IA, la vidéo et le web, en pratique. En ligne ou à Béjaïa."}
              </p>

              {/* Boutons d'action — volontairement sobres : pas de dégradé,
                  de halo ni de reflet animé, qui donnaient un rendu générique. */}
              <div className="flex flex-col xs:flex-row gap-3 justify-center lg:justify-start mb-8">
                <Link
                  to="/courses"
                  className="group btn-primary text-[16px] sm:text-[17px] px-6 py-3.5"
                >
                  {t('landing.discover_courses')}
                  <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
                </Link>
                <a
                  href="/guide-aimad-bouzidi.pdf"
                  download
                  className="btn-outline text-[16px] sm:text-[17px] px-6 py-[calc(0.875rem-2px)]"
                >
                  <Download size={18} />
                  {t('landing.download_guide')}
                </a>
              </div>

            </div>
            
            <div className="flex-1 w-full">
              {/* Vidéo de présentation à côté du texte. Rien tant que les
                  réglages ne sont pas chargés, plutôt que l'état vide du
                  lecteur (dont le texte s'adresse à l'admin, pas au visiteur). */}
              <div className="relative max-w-[560px] mx-auto lg:mr-[3%] px-[4%] lg:px-0">
                {/^\/[^/].*\.(mp4|webm)$/i.test(siteSettings.introVideoUrl || '') ? (
                  <Portable>
                    <video
                      src={siteSettings.introVideoUrl}
                      poster={siteSettings.introVideoUrl.replace(/\.(mp4|webm)$/i, '-poster.jpg')}
                      autoPlay muted loop playsInline
                      aria-label="Vidéo de présentation Mylta Academy"
                      className="absolute inset-0 w-full h-full bg-black object-cover"
                    />
                  </Portable>
                ) : siteSettings.introVideoUrl && (
                  <div className="relative z-10">
                    <UniversalVideoPlayer
                      url={siteSettings.introVideoUrl}
                      title="Vidéo de présentation Mylta Academy"
                      facade
                    />
                    {/* Repli : si le lecteur tiers ne charge pas (bloqueur de pub,
                        navigateur intégré Instagram/TikTok, réseau filtré), le
                        cadre reste noir et la vidéo est alors inaccessible
                        depuis la page. Ce lien donne toujours une porte de sortie. */}
                    <a
                      href={siteSettings.introVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-academy-textMain/55 hover:text-academy-primary transition-colors"
                    >
                      <ExternalLink size={13} />
                      {t('landing.watch_video')}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="section-container mt-14 lg:mt-20">
            <a href="#testimonials" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[15px] text-[#4f4f4f] dark:text-academy-textMain/70 hover:text-academy-textMain">
              <span className="flex gap-0.5 text-academy-primary" aria-hidden="true">
                {[0, 1, 2, 3, 4].map(i => <Star key={i} size={20} fill="currentColor" strokeWidth={0} />)}
              </span>
              <span>Plus de 170 personnes formées · {allReviews.length} avis d'étudiants</span>
            </a>
          </div>
        </section>

        <Clients />


        {/* Le présentiel a déjà son annonce en tête : ici, seulement les autres formules. */}
        <FormationsHub coaching={siteSettings.coaching} express={siteSettings.express} />

        <FormationAd inPerson={siteSettings.inPerson} />

        <Galerie />

        <InstagramFeed instagram={siteSettings.instagram} />



        {/* FORMATIONS */}
        <section className="py-16 lg:py-24">
          <div className="section-container">
            <div className="section-head mb-10 lg:mb-14">
              <h2>{t('landing.our_courses')}</h2>
            </div>

            {loading && <LoadingGrid count={3} />}
            {error && <ErrorState message={error} onRetry={refetch} />}
            {!loading && !error && (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {featuredCourses.map(c => (
                  <CourseCard key={c.id} course={c} onAccessClick={handleAccessClick} />
                ))}
              </div>
            )}
            {(siteSettings.upcomingCourses || []).length > 0 && (
              <div className={featuredCourses.length ? 'mt-8' : ''}>
                <h3 className="font-bold text-xl sm:text-2xl text-academy-textMain mb-4">Bientôt disponibles</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {siteSettings.upcomingCourses.map(c => (
                    <UpcomingCourseCard key={c.id || c.title} course={c} onDetails={setUpcomingOpen} />
                  ))}
                </div>
              </div>
            )}
            <div className="mt-10 text-center">
              <Link to="/courses" className="group btn-outline">
                {t('landing.view_all')} <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="py-16 lg:py-24 overflow-hidden relative">
          <div className="section-container section-head mb-10 lg:mb-12">
            <h2>{t('landing.students_reviews')} {t('landing.students')}</h2>
            <p>{t('landing.reviews_desc')}</p>
          </div>

          <div className="section-container">
            <div ref={pisteAvis}
                 onScroll={(e) => { const el = e.currentTarget; const w = el.firstChild?.offsetWidth || 1; setAvisIdx(Math.round(el.scrollLeft / (w + 24))) }}
                 className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-2">
              {allReviews.map((testimonial, idx) => (
                <article key={idx} className="snap-start shrink-0 w-[85%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)] flex flex-col">
                  <div className="relative aspect-[16/9] rounded-2xl bg-academy-primary/10 flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-academy-primary text-white flex items-center justify-center text-[26px] font-bold">{testimonial.avatar}</span>
                    {!testimonial.visitor && (
                      <span className="absolute top-3 left-3 rounded-md bg-white px-2 py-0.5 text-[12px] font-bold text-academy-textMain">{t('landing.verified')}</span>
                    )}
                  </div>
                  <p className="mt-4 text-[16px] font-bold leading-snug text-academy-textMain">&quot;{testimonial.text}&quot;</p>
                  <p className="mt-2 text-[15px] font-bold text-academy-primary underline underline-offset-4 decoration-2">
                    {testimonial.name}{testimonial.role ? ` · ${testimonial.role}` : ''}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-6">
              <div className="hidden sm:flex items-center gap-2">
                {allReviews.map((_, i) => (
                  <span key={i} className={`h-2 w-2 rounded-full ${i === avisIdx ? 'bg-academy-textMain' : 'bg-academy-border'}`} />
                ))}
              </div>
              <div className="flex gap-2">
                {[-1, 1].map(dir => (
                  <button key={dir} type="button" aria-label={dir < 0 ? 'Avis précédents' : 'Avis suivants'}
                          onClick={() => { const el = pisteAvis.current; if (el) el.scrollBy({ left: dir * ((el.firstChild?.offsetWidth || 300) + 24), behavior: 'smooth' }) }}
                          className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${dir > 0 ? 'bg-academy-primary text-white hover:bg-academy-light' : 'bg-academy-surfaceDark text-academy-textMain/50 hover:text-academy-textMain'}`}>
                    <ArrowRight size={20} className={dir < 0 ? 'rotate-180' : ''} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="section-container text-center mt-6">
            {reviewThanks
              ? <p className="text-sm font-bold text-emerald-700">Merci ! Votre avis est publié.</p>
              : <button type="button" onClick={() => isAuthenticated ? setReviewOpen(true) : setLoginOpen(true)}
                        className="text-sm font-bold border-b-2 border-academy-textMain hover:text-academy-primary hover:border-academy-primary">
                  Laisser un avis
                </button>}
          </div>
          {reviewOpen && (
            <ReviewModal onClose={() => setReviewOpen(false)}
                         onPublished={(r) => { if (r.id) setSiteReviews(rs => [r, ...rs]); setReviewOpen(false); setReviewThanks(true) }} />
          )}
        </section>

        <Productions productions={siteSettings.productions} />

        {siteSettings.contest?.enabled && !(siteSettings.contest.endDate && siteSettings.contest.endDate < new Date().toISOString().slice(0, 10)) && (
          <section className="section-container pt-4">
            <Link to="/concours" className="group relative flex max-w-3xl lg:max-w-none mx-auto card-academy overflow-hidden">
              <span className="flex-1 min-w-0 flex items-center justify-between gap-3 px-5 py-4">
                <span className="min-w-0">
                  <span className="block font-bold text-base sm:text-lg leading-tight text-academy-textMain">{siteSettings.contest.title}</span>
                  <span className="block text-xs text-academy-textMain/55 mt-0.5">Présentiel ou en ligne · tirage au sort</span>
                </span>
                <span className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-academy-primary text-academy-onPrimary px-4 py-2 text-[14px] font-bold group-hover:bg-academy-light transition-colors">Participer <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" /></span>
              </span>
            </Link>
          </section>
        )}

        {/* Formations gratuites au club scientifique de l'université de Béjaïa :
            un seul lien à partager au club, qui mène à l'inscription.
            Masqué tant que « Bandeau université » est coupé dans les réglages. */}
        {siteSettings.modules?.clubBannerEnabled === true && (
        <section className="section-container pt-4">
          <Link to="/club" className="group relative flex max-w-3xl lg:max-w-none mx-auto card-academy overflow-hidden">
            <span className="flex-1 min-w-0 flex items-center justify-between gap-3 px-5 py-4">
              <span className="min-w-0">
                <span className="block font-bold text-base sm:text-lg leading-tight text-academy-textMain">Formations gratuites à l'université de Béjaïa</span>
                <span className="block text-xs text-academy-textMain/55 mt-0.5">Club scientifique · Targa Ouzemmour</span>
              </span>
              <span className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-academy-primary text-academy-onPrimary px-4 py-2 text-[14px] font-bold group-hover:bg-academy-light transition-colors">M'inscrire <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" /></span>
            </span>
          </Link>
        </section>
        )}

        <section className="py-20 lg:py-28 text-center">
          <div className="section-container">
            <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.2] text-academy-textMain">Commencez votre première formation</h2>
            <div className="mt-8 flex flex-col xs:flex-row gap-3 justify-center">
              <Link to="/courses" className="btn-primary text-[17px] px-6 py-3.5">{t('landing.discover_courses')}</Link>
              <a href="/guide-aimad-bouzidi.pdf" download className="btn-outline text-[17px] px-6 py-[calc(0.875rem-2px)]">{t('landing.download_guide')}</a>
            </div>
          </div>
        </section>


        {/* FOOTER */}
        <footer className="border-t border-academy-border pt-16 pb-24 sm:pb-10">
          <div className="section-container grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Logo size="md" />
              </div>
              <p className="text-sm font-medium text-academy-textMain/60 max-w-sm leading-relaxed">
                {t('landing.footer_desc')}
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-academy-textMain mb-5 text-base">{t('landing.follow_us')}</h4>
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
              <h4 className="font-bold text-academy-textMain mb-5 text-base">{t('landing.info')}</h4>
              <ul className="space-y-4">
                <li><Link to="/courses" className="text-sm text-academy-textMain/60 hover:text-academy-primary transition-colors font-medium">{t('landing.catalog')}</Link></li>
                <li><button onClick={() => setIntroOpen(true)} className="text-sm text-academy-textMain/60 hover:text-academy-primary transition-colors font-medium">{t('landing.intro_video')}</button></li>
                <li><a href="https://wa.me/213795103743" target="_blank" rel="noopener noreferrer" className="text-sm text-academy-textMain/60 hover:text-academy-primary transition-colors font-medium">Contact WhatsApp</a></li>
              </ul>
            </div>
          </div>
          
          <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-academy-border/60 text-xs font-medium text-academy-textMain/40">
            <p>© {new Date().getFullYear()} Mylta Academy. {t('common.all_rights')}</p>
            <p className="inline-flex items-center gap-1.5"><CreditCard size={13} /> {t('landing.local_payment')} Edahabia · CIB · CCP · BaridiMob · RedotPay</p>
            <div className="flex gap-6">
              <Link to="/terms" className="hover:text-academy-textMain transition-colors">{t('landing.terms')}</Link>
              <Link to="/privacy" className="hover:text-academy-textMain transition-colors">{t('landing.privacy')}</Link>
            </div>
          </div>
        </footer>
      </div>

      <WelcomeChoice />
      {loginOpen  && <LoginModal   onClose={() => setLoginOpen(false)} onSuccess={() => setLoginOpen(false)} />}
      {upcomingOpen && <UpcomingCourseModal course={upcomingOpen} onClose={() => setUpcomingOpen(null)} />}
      {payModal   && <PaymentModal course={payModal} onClose={() => setPayModal(null)} />}
      {introOpen  && <IntroVideoModal onClose={handleCloseIntro} />}
    </>
  )
}
