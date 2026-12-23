import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin } from 'lucide-react'
import { getSessions } from '../api/sessions'

// Annonce de la prochaine session présentielle : une carte nette, à gauche le
// programme et les dates, à droite le prix et la réservation.

const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1)
const hour = (t) => (t || '').replace(':', 'h')

export default function FormationAd({ inPerson }) {
  const [session, setSession] = useState(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!inPerson?.enabled) return
    getSessions()
      .then(list => setSession(list.find(s => s.seatsLeft > 0) || null))
      .catch(() => {})
  }, [inPerson?.enabled])

  useEffect(() => {
    if (!session) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [session])

  if (!inPerson?.enabled || !session) return null

  const [y, m, d] = session.date.split('-').map(Number)
  const days = [0, 1, 2].map(i => new Date(y, m - 1, d + i))
  const month = cap(days[2].toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }))
  const price = Number(session.price) || Number(inPerson.price) || 0
  const oldPrice = Number(inPerson.oldPrice) > price ? Number(inPerson.oldPrice) : 0
  const remise = oldPrice > 0 ? Math.round((1 - price / oldPrice) * 100) : 0

  let left = Math.max(0, new Date(`${session.date}T${session.startTime || '08:30'}:00+01:00`) - now)
  const j = Math.floor(left / 86400000); left -= j * 86400000
  const h = Math.floor(left / 3600000);  left -= h * 3600000
  const mn = Math.floor(left / 60000)
  const pad = (n) => String(n).padStart(2, '0')

  return (
    <section className="section-container py-6 lg:py-10">
      <article className="card-academy overflow-hidden flex flex-col lg:flex-row">
        <div className="flex-1 min-w-0 p-6 sm:p-8 lg:p-10">
          <p className="text-[14px] font-semibold text-academy-textMain/60">
            Formation en présentiel · Béjaïa
          </p>

          <h2 className="mt-2 text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.15] tracking-[-0.01em] text-academy-textMain">
            3 jours pour filmer, monter et maîtriser l'IA
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-academy-textMain/70">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={16} /> {hour(session.startTime)} – {hour(session.endTime)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={16} /> {session.place || 'Béjaïa'}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {days.map((dt, i) => (
              <div key={i} className="w-16 sm:w-[72px] rounded-xl border border-academy-border py-2 text-center">
                <span className="block text-[22px] sm:text-[26px] font-bold leading-none text-academy-textMain">
                  {dt.getDate()}
                </span>
                <span className="block mt-1 text-[12px] text-academy-textMain/55 capitalize">
                  {dt.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', '')}
                </span>
              </div>
            ))}
            <span className="ms-2 text-[15px] font-semibold text-academy-textMain/70">{month}</span>
          </div>
        </div>

        <div className="shrink-0 lg:w-[320px] bg-academy-surfaceDark border-t lg:border-t-0 lg:border-l border-academy-border p-6 sm:p-8 flex flex-col justify-center">
          <div className="flex items-end justify-between gap-3">
            <div>
              {oldPrice > 0 && (
                <p className="text-[15px] line-through text-academy-textMain/45">
                  {oldPrice.toLocaleString('fr-FR')} DA
                </p>
              )}
              <p className="leading-none text-academy-textMain">
                <span className="text-[38px] font-bold">{price.toLocaleString('fr-FR')}</span>
                <span className="ms-1 text-[17px] font-semibold">DA</span>
              </p>
            </div>
            {remise > 0 && (
              <span className="shrink-0 rounded-md bg-academy-primary text-academy-onPrimary px-2 py-1 text-[13px] font-bold">
                −{remise}%
              </span>
            )}
          </div>

          <p className="mt-2 text-[14px] text-academy-textMain/60">
            Début dans {j} j {pad(h)} h {pad(mn)} min
          </p>

          <Link to="/coaching-presentiel" className="group btn-primary mt-5 w-full text-[16px]">
            Réserver ma place
            <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform rtl:rotate-180" />
          </Link>
        </div>
      </article>
    </section>
  )
}
