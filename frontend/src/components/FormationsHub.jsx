import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, CalendarDays, MapPin, Coins, Monitor, Users } from 'lucide-react'
import api from '../api/axios'
import { getSessions } from '../api/sessions'

// Accueil : les trois façons de se former, en bandeaux larges. Chaque carte
// porte sa couleur et, si le fichier existe, une photo au fond à droite.
// Les photos vivent dans public/cards/ ; sans elles, le dégradé suffit.

const money = (n) => `${Number(n).toLocaleString('fr-FR')} DA`
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const short = (iso, opts) => cap(new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', opts))
const range3 = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  const end = new Date(y, m - 1, d + 2)
  const endIso = `${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, '0')}-${String(end.getDate()).padStart(2, '0')}`
  return `${short(iso, { weekday: 'short', day: 'numeric' })} → ${short(endIso, { weekday: 'short', day: 'numeric', month: 'short' }).toLowerCase()}`
}
const hourShort = (t) => (t || '').replace(/^0/, '').replace(':00', 'h').replace(':', 'h')

// Carte verticale : photo en haut, puis le mode, le titre, les repères et
// un lien d'action. Les props de couleur des appels sont ignorées : toutes les
// cartes partagent désormais le même habillage neutre.
function Card({ ModeIcon, mode, aside, title, text, facts, next, nextLabel = 'Prochaine', to, cta, image, fallback, badge }) {
  return (
    <Link to={to} className="group card-academy flex flex-col overflow-hidden hover:-translate-y-0.5">
      <span className="relative block aspect-[16/10] overflow-hidden bg-academy-surfaceDark">
        <img src={image} alt="" loading="lazy" decoding="async"
             onError={(e) => { if (fallback && !e.currentTarget.dataset.repli) { e.currentTarget.dataset.repli = '1'; e.currentTarget.src = fallback } }}
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        {badge && <span className="absolute top-3 left-3 rounded-md bg-white px-2 py-0.5 text-[12px] font-bold text-academy-textMain shadow-sm">{badge}</span>}
      </span>

      <span className="flex-1 flex flex-col p-5 sm:p-6">
        <span className="flex items-center gap-1.5 text-[13px] font-semibold text-academy-textMain/60">
          <ModeIcon size={15} /> {mode}{aside ? ` · ${aside}` : ''}
        </span>
        <span className="mt-2 block text-[20px] sm:text-[22px] font-bold leading-snug text-academy-textMain">{title}</span>
        {text && <span className="mt-1.5 block text-[15px] leading-relaxed text-academy-textMain/70">{text}</span>}

        <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[15px] text-academy-textMain/75">
          {facts.map(([label, value, Icon]) => (
            <span key={label} className="inline-flex items-center gap-1.5">
              <Icon size={15} className="text-academy-textMain/50" aria-hidden="true" />
              <span className="sr-only">{label} :</span>
              <span className="font-semibold text-academy-textMain">{value}</span>
            </span>
          ))}
        </span>
        {next && <span className="mt-2 block text-[14px] text-academy-textMain/60">{nextLabel} : <span className="font-semibold text-academy-textMain">{next}</span></span>}

        <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[15px] font-bold text-academy-primary underline-offset-4 group-hover:underline">
          {cta} <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
        </span>
      </span>
    </Link>
  )
}

export default function FormationsHub({ coaching, inPerson, express }) {
  const [session, setSession] = useState(null)
  const [saturday, setSaturday] = useState(null)

  useEffect(() => {
    if (!inPerson?.enabled) return
    getSessions()
      .then(list => setSession(list.find(s => s.seatsLeft > 0) || null))
      .catch(() => {})
  }, [inPerson?.enabled])
  useEffect(() => {
    if (!express?.enabled) return
    api.get('/in-person/express/days')
      .then(({ data }) => setSaturday((data.days || []).find(d => d.seatsLeft > 0)?.day || null))
      .catch(() => {})
  }, [express?.enabled])

  const cards = []
  if (coaching?.enabled) cards.push(
    <Card key="online" ModeIcon={Monitor} mode="En ligne"
          surface="bg-white dark:bg-academy-surfaceDark border-2 border-academy-textMain/15 hover:border-academy-textMain/40"
          ink="text-academy-textMain" soft="text-academy-textMain/60" divider="bg-academy-textMain/15"
          chip="bg-academy-textMain text-academy-surface" button="bg-academy-textMain text-academy-surface"
          spine="bg-academy-textMain" tray="bg-academy-textMain/[0.04]"
          image="/cards/coaching.jpg" fallback="/galerie/photo-14.jpg"
          overlay="bg-gradient-to-r from-white via-white/85 to-transparent dark:from-academy-surfaceDark dark:via-academy-surfaceDark/85"
          title={coaching.title || 'Coaching en ligne'}
          facts={[['Durée', coaching.formats?.[0]?.duration || '2h30', Clock], ['Quand', '7 j / 7', CalendarDays]]}
          to="/coaching" cta="Choisir mon pack" />
  )
  if (inPerson?.enabled) cards.push(
    <Card key="3j" ModeIcon={Users} mode="Présentiel" aside="3 jours"
          surface="bg-white dark:bg-academy-surfaceDark border-2 border-academy-primary/30 hover:border-academy-primary"
          ink="text-academy-textMain" soft="text-academy-textMain/60" divider="bg-academy-textMain/15"
          chip="bg-academy-primary text-white" button="bg-academy-primary text-white"
          spine="bg-academy-primary" tray="bg-academy-primary/[0.06]"
          image="/cards/presentiel.jpg" fallback="/galerie/photo-11.jpg"
          overlay="bg-gradient-to-r from-white via-white/85 to-transparent dark:from-academy-surfaceDark dark:via-academy-surfaceDark/85"
          title={inPerson.title || 'Formation en présentiel'}
          facts={[['Lieu', 'Béjaïa', MapPin], ['Prix', inPerson.price ? money(inPerson.price) : '—', Coins]]}
          next={session ? `${range3(session.date)}${session.startTime ? (Number(session.startTime.slice(0, 2)) < 12 ? ' · matin' : ' · soir') : ''}` : inPerson.datesNotice ? 'dates bientôt annoncées' : null}
          to="/coaching-presentiel" cta="Voir les dates" />
  )
  if (express?.enabled) cards.push(
    <Card key="1j" ModeIcon={Users} mode="Présentiel" aside="chaque samedi" badge="Nouveau"
          surface="bg-white dark:bg-academy-surfaceDark border-2 border-[#2f6fe4]/30 hover:border-[#2f6fe4]"
          ink="text-academy-textMain" soft="text-academy-textMain/60" divider="bg-academy-textMain/15"
          chip="bg-[#2f6fe4] text-white" button="bg-[#2f6fe4] text-white"
          spine="bg-[#2f6fe4]" tray="bg-[#2f6fe4]/[0.07]"
          image="/cards/express.jpg" fallback="/galerie/photo-15.jpg"
          overlay="bg-gradient-to-r from-white via-white/85 to-transparent dark:from-academy-surfaceDark dark:via-academy-surfaceDark/85"
          title="Montage vidéo en 1 jour"
          facts={[['Horaires', `${hourShort(express.startTime)}–${hourShort(express.endTime)}`, Clock], ['Lieu', 'Viga Center', MapPin], ['Prix', money(express.price), Coins]]}
          next={saturday ? short(saturday, { weekday: 'long', day: 'numeric', month: 'long' }) : null}
          to="/formation-1-jour" cta="Réserver mon samedi" />
  )
  if (!cards.length) return null

  return (
    <section className="py-16 lg:py-24 bg-academy-surfaceDark">
      <div className="section-container">
        <div className="section-head mb-10 lg:mb-14">
          <h2>Choisissez votre façon d'apprendre</h2>
          <p>En ligne avec un coach, ou en présentiel à Béjaïa.</p>
        </div>
        <div className={`grid gap-6 mx-auto ${cards.length === 1 ? 'max-w-md' : cards.length === 2 ? 'sm:grid-cols-2 max-w-4xl' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>{cards}</div>
      </div>
    </section>
  )
}
