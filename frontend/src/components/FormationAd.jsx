import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getSessions } from '../api/sessions'
import { Telephone } from './Ecran'

// Annonce de la prochaine session présentielle, mise en page comme une section
// « fonctionnalités » : à gauche un téléphone qui joue un clip tourné en
// formation, à droite le programme jour par jour, le lieu et le prix.

const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1)
const hour = (t) => (t || '').replace(':', 'h')
const PROGRAMME = ['Filmer comme un pro', 'Monter vite, et faire travailler l\'IA', 'Publier, être vu, être payé']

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
    const t = setInterval(() => setNow(Date.now()), 60000)
    return () => clearInterval(t)
  }, [session])

  if (!inPerson?.enabled || !session) return null

  const [y, m, d] = session.date.split('-').map(Number)
  const days = [0, 1, 2].map(i => new Date(y, m - 1, d + i))
  const jour = (dt) => cap(dt.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }))
  const price = Number(session.price) || Number(inPerson.price) || 0
  const oldPrice = Number(inPerson.oldPrice) > price ? Number(inPerson.oldPrice) : 0
  const remise = oldPrice > 0 ? Math.round((1 - price / oldPrice) * 100) : 0

  let left = Math.max(0, new Date(`${session.date}T${session.startTime || '08:30'}:00+01:00`) - now)
  const j = Math.floor(left / 86400000); left -= j * 86400000
  const h = Math.floor(left / 3600000)

  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        <div className="section-head">
          <h2>3 jours pour filmer, monter et maîtriser l'IA</h2>
          <p>Formation en présentiel à Béjaïa, au smartphone, en petit groupe.</p>
        </div>

        <div className="mt-10 lg:mt-14 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative h-[380px] sm:h-[460px] overflow-hidden rounded-2xl bg-academy-surfaceDark flex justify-center pt-10 sm:pt-12">
            <Telephone className="w-[210px] sm:w-[250px] h-fit">
              <video src="/galerie/clip-50.mp4" poster="/galerie/clip-50.jpg" autoPlay muted loop playsInline
                     aria-label="Clip tourné pendant la formation"
                     className="absolute inset-0 w-full h-full object-cover" />
            </Telephone>
          </div>

          <div className="space-y-6">
            {days.map((dt, i) => (
              <div key={i}>
                <h3 className="text-[18px] font-bold text-academy-textMain">Jour {i + 1} · {PROGRAMME[i]}</h3>
                <p className="mt-1 text-[16px] text-[#4f4f4f] dark:text-academy-textMain/70">{jour(dt)}</p>
              </div>
            ))}
            <div>
              <h3 className="text-[18px] font-bold text-academy-textMain">Lieu et horaires</h3>
              <p className="mt-1 text-[16px] text-[#4f4f4f] dark:text-academy-textMain/70">
                {session.place || 'Béjaïa'} · {hour(session.startTime)} – {hour(session.endTime)}
              </p>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-academy-textMain">Tarif</h3>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-[16px] text-[#4f4f4f] dark:text-academy-textMain/70">
                <span className="text-[22px] font-bold text-academy-textMain">{price.toLocaleString('fr-FR')} DA</span>
                {oldPrice > 0 && <span className="line-through">{oldPrice.toLocaleString('fr-FR')} DA</span>}
                {remise > 0 && <span className="font-bold text-academy-primary">−{remise}%</span>}
                <span>· début dans {j} j {h} h</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-14 text-center">
          <Link to="/coaching-presentiel" className="btn-primary text-[17px] px-6 py-3.5">Réserver ma place</Link>
        </div>
      </div>
    </section>
  )
}
