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
    <section className="py-16 lg:py-24 bg-academy-surfaceDark">
      <div className="section-container">
        <div className="flex flex-col items-center gap-4">
          <div className="section-head">
            <h2>Nos formations et nos étudiants</h2>
            <p>Chaque vidéo a été tournée et montée avec un téléphone. Appuyez pour la voir sur Instagram.</p>
          </div>
          <a href={`https://www.instagram.com/${instagram.account}/`} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-1.5 text-[15px] font-bold text-academy-primary underline-offset-4 hover:underline">
            <Instagram size={15} /> @{instagram.account}
          </a>
        </div>

        {shown.length > 2 && (
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {shown.map(t => (
              <button key={t.id} type="button" onClick={() => setTag(t.id)}
                      className={`shrink-0 px-5 py-3 rounded-lg text-[16px] font-semibold transition-colors ${
                        tag === t.id ? 'bg-academy-primary/10 text-academy-primary'
                                     : 'bg-[#ececec] dark:bg-academy-surface text-academy-textMain hover:bg-[#e2e2e2]'}`}>
                {t.label}
              </button>
            ))}
          </div>
        )}

        <div ref={rangee} className="mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-1">
          {posts.slice(0, limite).map(p => (
            <a key={p.code} href={`https://www.instagram.com/p/${p.code}/`} target="_blank" rel="noopener noreferrer"
               className="group snap-start shrink-0 w-[62%] sm:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-3.75rem)/4)]">
              <div className="relative rounded-lg overflow-hidden bg-black aspect-[9/16] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.35)]">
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
                <p className="mt-3 text-[15px] font-bold text-academy-textMain">{TAG_LABEL[p.tag]}</p>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
