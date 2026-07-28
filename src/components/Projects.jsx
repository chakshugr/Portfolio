const projects = [
  {
    title: 'IT Help Desk Ticketing System',
    period: 'June 2026',
    description:
      'A full-stack help desk ticketing app with role-based access control: users submit and track their own tickets, while an admin role (enforced via Supabase Row Level Security, not just the UI) can view every ticket, update status and priority, and filter by submitter.',
    tags: ['React', 'Supabase', 'JavaScript', 'Vite'],
    github: 'https://github.com/chakshhhu/helpdesk',
  },
  {
    title: 'Task Manager',
    period: 'June 2026',
    description:
      'A full-stack task management app with a React frontend and a C# ASP.NET Core REST API backend. Supports full CRUD operations with SQLite via Entity Framework Core.',
    tags: ['React', 'C#', 'ASP.NET Core', 'SQLite', 'Entity Framework'],
    github: 'https://github.com/chakshugr/task-manager',
  },
  {
    title: 'Company Link Directory',
    period: 'May 2026',
    description:
      'A browser-based internal link directory built for company employees to find and access all important company links in one place.',
    tags: ['React', 'JavaScript', 'Vite'],
    github: null,
  },
  {
    title: 'Employee Directory',
    period: null,
    description:
      'An internal employee directory deployed to Azure Static Web Apps with Azure AD authentication for role-based secure access.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Azure'],
    github: null,
  },
  {
    title: 'Energy Drift Detection — MISO',
    period: 'Aug 2025 – May 2026',
    description:
      'Collaborated with Midcontinent Independent System Operator (MISO) via The Data Mine to analyze interconnection queue data and predict shifts in Generator Interconnection Commercial Operation Dates.',
    tags: ['Python', 'Azure', 'Machine Learning', 'Data Analysis'],
    github: null,
  },
  {
    title: 'Student Management System',
    period: 'Sept 2024',
    description:
      'A Canvas-like student management system built in Python with a CSV-based persistent storage system ensuring 100% data retention across sessions.',
    tags: ['Python', 'CSV', 'OOP'],
    github: null,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-8 py-28 border-t border-zinc-800/60">
      <div className="flex items-center gap-4 mb-14">
        <span className="text-amber-500 text-sm" style={{ fontFamily: 'Fira Code, monospace' }}>
          02
        </span>
        <h2 className="text-3xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
          Projects
        </h2>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-[#0F1017] border border-zinc-800/80 rounded-2xl p-6 flex flex-col hover:border-amber-500/30 transition-colors group"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3
                className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {project.title}
              </h3>
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-amber-500 transition-colors shrink-0 text-xs border border-zinc-700 hover:border-amber-500/50 px-3 py-1 rounded-full"
                  style={{ fontFamily: 'Fira Code, monospace' }}
                >
                  GitHub →
                </a>
              ) : (
                <span
                  className="text-zinc-700 text-xs border border-zinc-800 px-3 py-1 rounded-full shrink-0"
                  style={{ fontFamily: 'Fira Code, monospace' }}
                >
                  private
                </span>
              )}
            </div>

            {project.period && (
              <p className="text-zinc-600 text-xs mb-3" style={{ fontFamily: 'Fira Code, monospace' }}>
                {project.period}
              </p>
            )}

            <p className="text-zinc-400 text-sm leading-relaxed mb-5 flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-amber-500/10 text-amber-400/80 text-xs px-3 py-1 rounded-full border border-amber-500/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
