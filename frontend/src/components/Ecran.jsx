// Cadres d'appareils dessinés en CSS, pour montrer nos vidéos « dans un
// écran » : un ordinateur portable et un téléphone. Pas d'image à charger.

export function Portable({ children, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <div className="rounded-t-[14px] sm:rounded-t-[18px] bg-[#1d1d1f] p-[2.2%] pb-[2.8%] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-black">{children}</div>
      </div>
      <div className="relative -mx-[6%] h-[10px] sm:h-[14px] rounded-b-[14px] bg-gradient-to-b from-[#e4e5e7] to-[#b4b5b8]">
        <span className="absolute left-1/2 top-0 h-[4px] sm:h-[5px] w-[16%] -translate-x-1/2 rounded-b-md bg-[#a3a4a7]" />
      </div>
    </div>
  )
}

export function Telephone({ children, className = '' }) {
  return (
    <div className={`relative rounded-[2.2rem] bg-[#1d1d1f] p-[9px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] ${className}`}>
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.7rem] bg-black">
        {children}
        <span className="absolute left-1/2 top-2 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-[#1d1d1f]" />
      </div>
    </div>
  )
}
