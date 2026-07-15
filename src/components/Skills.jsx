const skillGroups = [
  {
    category: 'Languages',
    color: 'text-amber-400',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C#', 'SQL', 'C', 'C++', 'R', 'MATLAB'],
  },
  {
    category: 'Frontend',
    color: 'text-sky-400',
    items: ['React', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    category: 'Backend & Database',
    color: 'text-emerald-400',
    items: ['ASP.NET Core', '.NET', 'SQLite', 'Entity Framework'],
  },
  {
    category: 'Data & ML',
    color: 'text-violet-400',
    items: ['Pandas', 'NumPy', 'Regression', 'Classification', 'Data Visualization'],
  },
  {
    category: 'Tools & Platforms',
    color: 'text-rose-400',
    items: ['Git', 'GitHub', 'Azure', 'Vite', 'Jupyter Notebook', 'VS Code'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-8 py-28 border-t border-zinc-800/60">
      <div className="flex items-center gap-4 mb-14">
        <span className="text-amber-500 text-sm" style={{ fontFamily: 'Fira Code, monospace' }}>
          02
        </span>
        <h2 className="text-3xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
          Skills
        </h2>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="bg-[#0F1017] border border-zinc-800/80 rounded-2xl p-6 hover:border-zinc-700 transition-colors"
          >
            <h3
              className={`text-sm font-semibold mb-4 tracking-widest uppercase ${group.color}`}
              style={{ fontFamily: 'Fira Code, monospace' }}
            >
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="bg-zinc-800/80 text-zinc-300 text-xs px-3 py-1.5 rounded-full hover:bg-zinc-700 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
