// Le récapitulatif de réservation affiché à la fin de l'inscription : une
// carte nette qui reprend la formation, les dates, le lieu et le nom.

function Champ({ label, valeur, className = '' }) {
  if (!valeur) return null
  return (
    <div className={`min-w-0 ${className}`}>
      <p className="text-[13px] font-semibold text-academy-textMain/55">{label}</p>
      <p className="mt-0.5 text-[15px] font-bold leading-snug text-academy-textMain">{valeur}</p>
    </div>
  )
}

export default function TicketDechire({ titre, date, heures, lieu, nom }) {
  return (
    <div className="card-academy overflow-hidden" aria-label="Récapitulatif de réservation">
      <div className="flex items-center justify-between gap-3 bg-academy-primary px-5 py-3">
        <span className="text-[14px] font-bold text-academy-onPrimary">Mylta Academy</span>
        <span className="rounded-md bg-white/15 px-2 py-0.5 text-[12px] font-bold text-academy-onPrimary">Réservé</span>
      </div>

      <div className="px-5 py-5">
        <p className="text-[13px] font-semibold text-academy-textMain/55">Formation en présentiel</p>
        <p className="mt-1 font-bold text-[1.35rem] sm:text-[1.6rem] leading-[1.15] text-academy-textMain">{titre}</p>

        <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-academy-border pt-4">
          <Champ label="Dates" valeur={date} className="col-span-2 sm:col-span-1" />
          <Champ label="Horaires" valeur={heures} />
          <Champ label="Lieu" valeur={lieu} />
          <Champ label="Au nom de" valeur={nom} />
        </div>
      </div>
    </div>
  )
}
