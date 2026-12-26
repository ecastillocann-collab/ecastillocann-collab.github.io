import { ClientSystems } from './components/ClientSystems'
import { Contact } from './components/Contact'
import { Flagship } from './components/Flagship'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Impact } from './components/Impact'
import { OntarioGrid } from './components/OntarioGrid'
import { Projects } from './components/Projects'
import { SaasBenchmark } from './components/SaasBenchmark'
import { Stack } from './components/Stack'

export default function App() {
  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="overflow-x-clip focus:outline-none">
        <Hero />
        <OntarioGrid />
        <Flagship />
        <SaasBenchmark />
        <Projects />
        <ClientSystems />
        <Impact />
        <Stack />
      </main>
      <Contact />
    </div>
  )
}
