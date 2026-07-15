export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-[#09090F]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(245,158,11,0.12), transparent)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-8 py-40 w-full">
        <p
          className="text-amber-500 text-sm tracking-[0.25em] uppercase mb-8"
          style={{ fontFamily: 'Fira Code, monospace' }}
        >
          &gt; hello, world
        </p>

        <h1
          className="text-7xl sm:text-8xl font-extrabold text-white leading-none tracking-tight mb-8"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Chakshu
          <br />
          <span className="text-amber-500">Grover</span>
        </h1>

        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-amber-500" />
          <p
            className="text-zinc-500 text-xs tracking-widest uppercase"
            style={{ fontFamily: 'Fira Code, monospace' }}
          >
            CS Student · Purdue University · GPA 3.93
          </p>
        </div>

        <p className="text-zinc-400 text-xl max-w-lg leading-relaxed mb-14">
          CS student with a love for math, coding, and making things work.
        </p>

        <div className="flex gap-4 flex-wrap">
          <a
            href="#projects"
            className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-7 py-3 rounded-lg transition-colors text-sm"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white px-7 py-3 rounded-lg transition-colors text-sm"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}
