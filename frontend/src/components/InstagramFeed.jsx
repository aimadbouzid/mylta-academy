import { useState } from 'react'
import { Instagram } from 'lucide-react'
import { useLotDefile } from '../hooks/useLotDefile'

// Publications Instagram de l'académie, montrées sur l'accueil.
// Instagram interdit à ses vidéos de se lire dans un autre site : son cadre
// intégré affiche « Watch on Instagram » et emmène le visiteur ailleurs. On
// montre donc l'image de chaque publication, hébergée ici, et un appui ouvre
// la publication d'origine — compte et lien exacts.

const TAGS = [
  { id: 'all', label: 'Tout' },
  { id: 'etudiant', label: 'Fait par nos étudiants' },
  { id: 'resultat', label: 'Fait au téléphone' },
  { id: 'temoignage', label: 'Témoignages' },
  { id: 'formation', label: 'En formation' },
]
const TAG_LABEL = {
  etudiant: 'Fait par un étudiant',
  resultat: 'Fait au téléphone',
  temoignage: 'Témoignage',
  formation: 'En formation',
  ia: 'IA',
}

export default function InstagramFeed({ instagram }) {
  const [tag, setTag] = useState('all')
  const tous = instagram?.posts || []
  const posts = tag === 'all' ? tous : tous.filter(p => p.tag === tag)
  // Les crochets doivent être appelés avant toute sortie anticipée.
  const [rangee, limite] = useLotDefile(posts.length, 8)

  if (!instagram?.enabled || !tous.length) return null

  const shown = TAGS.filter(t => t.id === 'all' || tous.some(p => p.tag === t.id))

  return (
    <section className="dark sec sec-ink">
      <div className="section-container">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="sec-eyebrow">En vrai, pas en promesse</p>
            <h2 className="sec-title font-display font-black">
              Nos formations et nos étudiants
            </h2>
            <p className="sec-sub">
              Chaque vidéo a été tournée et montée avec un téléphone. Appuyez pour la voir sur Instagram.
            </p>
          </div>
          <a href={`https://www.instagram.com/${instagram.account}/`} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-1.5 text-sm font-bold text-academy-textMain border-b-2 border-academy-textMain hover:text-academy-primary hover:border-academy-primary transition-colors">
            <Instagram size={15} /> @{instagram.account}
          </a>
        </div>

        {shown.length > 2 && (
          <div className="mt-8 flex gap-2 overflow-x-auto hide-scrollbar">
            {shown.map(t => (
              <button key={t.id} type="button" onClick={() => setTag(t.id)}
                      className={`shrink-0 px-4 py-2 rounded-full text-[14px] font-bold border transition-colors ${
                        tag === t.id ? 'bg-academy-textMain text-academy-surface border-academy-textMain'
                                     : 'border-academy-border text-academy-textMain/65 hover:border-academy-textMain/40'}`}>
                {t.label}
              </button>
            ))}
          </div>
        )}

        <div ref={rangee} className="mt-6 flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pt-1 pb-3">
          {posts.slice(0, limite).map(p => (
            <a key={p.code} href={`https://www.instagram.com/p/${p.code}/`} target="_blank" rel="noopener noreferrer"
               className="group snap-start shrink-0 w-[160px] sm:w-[212px]">
              <div className="media-card aspect-[9/16]">
                <img src={`/instagram/${p.code}.jpg`} alt={`Publication de @${p.account || instagram.account}`}
                     loading="lazy" decoding="async"
                     className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                <div className="absolute inset-x-0 bottom-0 p-2.5 pt-10 bg-gradient-to-t from-black/85 to-transparent">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-white/75">Créée avec un téléphone</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[12px] font-bold text-white">
                    <Instagram size={12} className="shrink-0" /> @{p.account || instagram.account}
                  </p>
                </div>
              </div>
              {p.tag && TAG_LABEL[p.tag] && (
                <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.12em] text-academy-primary">{TAG_LABEL[p.tag]}</p>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
