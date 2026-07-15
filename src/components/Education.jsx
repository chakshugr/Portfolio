export default function Education() {
  return (
    <section id="education" className="max-w-5xl mx-auto px-8 py-28 border-t border-zinc-800/60">
      <div className="flex items-center gap-4 mb-14">
        <span className="text-amber-500 text-sm" style={{ fontFamily: 'Fira Code, monospace' }}>
          01
        </span>
        <h2 className="text-3xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
          Education
        </h2>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>

      <div className="bg-[#0F1017] border border-zinc-800/80 rounded-2xl p-8 hover:border-amber-500/30 transition-colors group">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <h3
              className="text-xl font-bold text-white mb-1"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Purdue University
            </h3>
            <p className="text-zinc-400">Bachelor of Science, Computer Science · Math Minor</p>
          </div>
          <div className="text-right shrink-0">
            <span
              className="text-amber-500 text-sm"
              style={{ fontFamily: 'Fira Code, monospace' }}
            >
              May 2027
            </span>
            <p className="text-zinc-500 text-sm">Indianapolis, IN</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 bg-zinc-800/60 rounded-lg px-4 py-2">
            <span className="text-amber-500 text-sm font-semibold">GPA</span>
            <span className="text-white font-bold">3.93 / 4.0</span>
          </div>
          <div className="flex items-center gap-2 bg-zinc-800/60 rounded-lg px-4 py-2">
            <span className="text-amber-500 text-sm">🏆</span>
            <span className="text-zinc-300 text-sm">International Jaguar Excellence Award</span>
          </div>
        </div>
      </div>
    </section>
  )
}
