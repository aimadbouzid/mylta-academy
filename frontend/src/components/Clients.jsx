import { useRef } from 'react'
import { CLIENTS } from '../data/clients'
import { usePauseHorsEcran } from '../hooks/usePauseHorsEcran'

// Les entreprises qui nous ont confié leurs tournages, en bandeau qui défile.
// Le défilement est une animation CSS sur une liste écrite deux fois : la
// seconde reprend là où la première finit, donc la boucle ne se voit pas, et
// rien ne tourne en JavaScript. Le bandeau s'arrête quand on le survole.

export default function Clients() {
  const piste = useRef(null)
  usePauseHorsEcran(piste)

  if (!CLIENTS.length) return null

  return (
    <section className="sec border-t border-academy-border">
      <div className="section-container">
        <p className="sec-eyebrow">Ils nous font confiance</p>
        <h2 className="sec-title font-display font-black">
          {CLIENTS.length} entreprises nous ont confié leurs vidéos
        </h2>
        <p className="sec-sub">
          Hôtels, agences de voyage, promotion immobilière, commerces. C'est ce travail que nous enseignons.
        </p>
      </div>

      <div className="section-container mt-9 lg:mt-12">
      <div className="panneau-logos py-6 sm:py-8 bandeau-clients">
        <div ref={piste} className="bandeau-clients-piste">
          {[0, 1].map(copie => (
            <ul key={copie} aria-hidden={copie === 1} className="flex items-center gap-5 sm:gap-9 pe-5 sm:pe-9 shrink-0">
              {CLIENTS.map(c => (
                <li key={c.nom} className="shrink-0">
                  <img src={c.logo} alt={copie === 0 ? c.nom : ''} loading="lazy" decoding="async"
                       width="300" height="300"
                       className="w-16 h-16 sm:w-24 sm:h-24 rounded-full object-cover bg-white ring-1 ring-black/5
                                  shadow-[0_8px_20px_-12px_rgba(0,0,0,0.35)]
                                  grayscale opacity-85 transition duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-105" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      </div>
    </section>
  )
}
