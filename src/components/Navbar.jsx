export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/60 bg-[#09090F]/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-8 h-16 flex items-center justify-between">
        <span className="text-amber-500 font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>
          CG
        </span>
        <div className="flex items-center gap-8">
          {['Skills', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-zinc-400 hover:text-white text-sm transition-colors hidden sm:block"
              style={{ fontFamily: 'Fira Code, monospace' }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
