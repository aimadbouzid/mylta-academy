import { Instagram, ArrowUpRight } from 'lucide-react'
import { useLotDefile } from '../hooks/useLotDefile'

// Les tournages que nous réalisons pour des clients, en bas de l'accueil.
// Comme le fil de l'académie : l'image est hébergée ici et l'appui ouvre la
// publication, Instagram n'autorisant pas la lecture dans un autre site.

export default function Productions({ productions }) {
  const posts = productions?.posts || []
  const [rangee, limite] = useLotDefile(posts.length, 8)

  if (!productions?.enabled || !posts.length) return null

  return (
    <section className="py-16 lg:py-24 bg-academy-surfaceDark">
      <div className="section-container">
        <div className="flex flex-col items-center gap-4">
          <div className="section-head">
            <h2>Nos productions audiovisuelles</h2>
            <p>Ce que nous tournons et montons pour nos clients. C'est ce métier que nous enseignons.</p>
          </div>
          <a href={`https://www.instagram.com/${productions.account}/`} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-1.5 text-[15px] font-bold text-academy-primary underline-offset-4 hover:underline">
            <Instagram size={15} /> @{productions.account}
          </a>
        </div>

        <div ref={rangee} className="mt-10 flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-1">
          {posts.slice(0, limite).map(p => (
            <a key={p.code} href={`https://www.instagram.com/reel/${p.code}/`} target="_blank" rel="noopener noreferrer"
               className="group snap-start shrink-0 w-[80%] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
              <div className="relative rounded-2xl overflow-hidden bg-black aspect-[4/5]">
                <img src={`/productions/${p.code}.jpg`} alt={`Production de @${p.account}`}
                     loading="lazy" decoding="async"
                     className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                <div className="absolute inset-x-0 bottom-0 p-5 pt-24 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                  <p className="text-[18px] font-bold leading-snug text-white">Production pour un client</p>
                  <p className="mt-2 flex items-center gap-1.5 text-[14px] text-white/85">
                    <Instagram size={14} className="shrink-0" /> @{p.account}
                  </p>
                </div>
                <ArrowUpRight size={18} className="absolute top-3 right-3 text-white/80" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
