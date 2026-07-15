const experiences = [
  {
    company: 'E-gineering, Inc.',
    role: 'Software Development Intern',
    location: 'Indianapolis, IN',
    period: '2025 – Present',
    bullets: [
      'Collaborate within agile teams to build, test, and debug high-impact custom software solutions for enterprise clients.',
      'Analyze client requirements to write clean, maintainable backend and frontend architectures following industry best practices.',
      'Apply OOD principles, data structures, and algorithms to optimize application performance.',
      'Utilize Git/GitHub and code-review workflows to ensure secure, production-ready feature delivery.',
    ],
  },
  {
    company: 'Academic Success Center – Purdue University',
    role: 'Peer Success Coach',
    location: 'Indianapolis, IN',
    period: 'May 2026 – Present',
    bullets: [
      'Serve as the primary point person for students navigating academic and personal transitions.',
      'Develop individualized success plans and goal-tracking frameworks, connecting students with campus resources.',
      'Contribute to a more supportive academic environment through consistent, high-impact mentorship.',
    ],
  },
  {
    company: 'Mathematics Assistance Center – IU Indianapolis',
    role: 'Calculus Manager',
    location: 'Indianapolis, IN',
    period: 'May 2025 – May 2026',
    bullets: [
      'Oversaw daily operations, coordinating schedules for 20+ tutors and addressing needs of 50+ students daily.',
      'Led recruitment by designing competency exams for 30+ candidates and selecting qualified tutors.',
      'Implemented a digital check-in system reducing student wait times by 40% through real-time analytics.',
    ],
  },
  {
    company: 'Mathematics Assistance Center – IU Indianapolis',
    role: 'Calculus Tutor & Math Peer Mentor',
    location: 'Indianapolis, IN',
    period: 'Aug 2024 – May 2025',
    bullets: [
      'Provided individualized academic support in Algebra, Geometry, and Calculus to 100+ students.',
      'Facilitated weekly math workshops for a registered course section of 30+ peers.',
      'Analyzed engagement trends alongside mentors to improve departmental resource distribution by 15%.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-8 py-28 border-t border-zinc-800/60">
      <div className="flex items-center gap-4 mb-14">
        <span className="text-amber-500 text-sm" style={{ fontFamily: 'Fira Code, monospace' }}>
          03
        </span>
        <h2 className="text-3xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
          Experience
        </h2>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-zinc-800 ml-[7px] hidden sm:block" />

        <div className="flex flex-col gap-10">
          {experiences.map((exp, i) => (
            <div key={i} className="sm:pl-10 relative">
              <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-amber-500 bg-[#09090F] hidden sm:block" />

              <div className="bg-[#0F1017] border border-zinc-800/80 rounded-2xl p-6 hover:border-amber-500/30 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h3
                      className="text-lg font-bold text-white"
                      style={{ fontFamily: 'Syne, sans-serif' }}
                    >
                      {exp.role}
                    </h3>
                    <p className="text-amber-500/80 text-sm">{exp.company}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className="text-zinc-500 text-xs"
                      style={{ fontFamily: 'Fira Code, monospace' }}
                    >
                      {exp.period}
                    </span>
                    <p className="text-zinc-600 text-xs">{exp.location}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-zinc-400 text-sm leading-relaxed">
                      <span className="text-amber-500 mt-1.5 shrink-0">▸</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
