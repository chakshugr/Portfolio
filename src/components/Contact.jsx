export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-8 py-28 border-t border-zinc-800/60">
      <div className="flex items-center gap-4 mb-14">
        <span className="text-amber-500 text-sm" style={{ fontFamily: 'Fira Code, monospace' }}>
          03
        </span>
        <h2 className="text-3xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
          Contact
        </h2>
        <div className="flex-1 h-px bg-zinc-800" />
      </div>

      <p className="text-zinc-400 text-lg max-w-xl mb-12 leading-relaxed">
        I'm open to new opportunities. Whether you have a question or just want to say hi — feel free to reach out!
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href="mailto:chakshugrover28@gmail.com"
          className="flex items-center gap-3 bg-[#0F1017] border border-zinc-800/80 hover:border-amber-500/40 text-zinc-300 hover:text-white px-6 py-4 rounded-xl transition-colors group"
        >
          <span className="text-amber-500 group-hover:scale-110 transition-transform">✉</span>
          <span className="text-sm" style={{ fontFamily: 'Fira Code, monospace' }}>
            chakshugrover28@gmail.com
          </span>
        </a>

        <a
          href="https://www.linkedin.com/in/chakshu-grover"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-[#0F1017] border border-zinc-800/80 hover:border-amber-500/40 text-zinc-300 hover:text-white px-6 py-4 rounded-xl transition-colors group"
        >
          <span className="text-amber-500 group-hover:scale-110 transition-transform">in</span>
          <span className="text-sm" style={{ fontFamily: 'Fira Code, monospace' }}>
            LinkedIn
          </span>
        </a>

        <a
          href="https://github.com/chakshhhu"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-[#0F1017] border border-zinc-800/80 hover:border-amber-500/40 text-zinc-300 hover:text-white px-6 py-4 rounded-xl transition-colors group"
        >
          <span className="text-amber-500 group-hover:scale-110 transition-transform">gh</span>
          <span className="text-sm" style={{ fontFamily: 'Fira Code, monospace' }}>
            GitHub
          </span>
        </a>
      </div>
    </section>
  )
}
