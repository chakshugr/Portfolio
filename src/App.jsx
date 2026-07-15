import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090F] text-zinc-100">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      <footer className="text-center py-8 text-zinc-700 text-sm border-t border-zinc-800/50"
        style={{ fontFamily: 'Fira Code, monospace' }}>
        built with react & tailwind css
      </footer>
    </div>
  )
}
