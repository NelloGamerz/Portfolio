import { Suspense, lazy, memo } from 'react'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'

const Hero = lazy(() => import('../components/sections/Hero'))
const About = lazy(() => import('../components/sections/About'))
const Skills = lazy(() => import('../components/sections/Skills'))
const Projects = lazy(() => import('../components/sections/Projects'))
const Experience = lazy(() => import('../components/sections/Experience'))
const Contact = lazy(() => import('../components/sections/Contact'))

function SectionFallback() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="glass-panel h-40 animate-pulse rounded-3xl" />
    </div>
  )
}

function Home() {
  return (
    <div className="overflow-x-hidden bg-slate-950 text-slate-100">
      <Navbar />
      <Suspense fallback={<SectionFallback />}>
        <Hero />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <About />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Experience />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Contact />
      </Suspense>
      <Footer />
    </div>
  )
}

export default memo(Home)
