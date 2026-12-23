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
    <section className="pt-4 pb-16 lg:pb-24">
      <div className="section-container">
        <h2 className="text-center text-[18px] font-bold text-academy-textMain">
          Ils nous font confiance : {CLIENTS.length} entreprises nous ont confié leurs vidéos
        </h2>

      <div className="mt-6 py-8 rounded-2xl bg-academy-surfaceDark bandeau-clients">
        <div ref={piste} className="bandeau-clients-piste">
          {[0, 1].map(copie => (
            <ul key={copie} aria-hidden={copie === 1} className="flex items-center gap-4 sm:gap-7 pe-4 sm:pe-7 shrink-0">
              {CLIENTS.map(c => (
                <li key={c.nom} className="shrink-0">
                  <img src={c.logo} alt={copie === 0 ? c.nom : ''} loading="lazy" decoding="async"
                       width="300" height="300"
                       className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover bg-white border border-academy-border
                                  grayscale opacity-80 transition duration-300 hover:grayscale-0 hover:opacity-100" />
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
