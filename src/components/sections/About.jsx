import { memo } from 'react'
import { motion } from 'framer-motion'
import Card from '../ui/Card'
import SectionWrapper from '../ui/SectionWrapper'
import { aboutHighlights } from '../../utils/constants'
import { cardReveal } from '../../utils/animations'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function About() {
  const getAnimation = useScrollAnimation()

  return (
    <SectionWrapper
      id="about"
      eyebrow="About"
      title="I build software that stays clear under scale, complexity, and change."
      description="My approach combines product empathy with systems thinking. I care about interaction quality, operational resilience, and the engineering patterns that help teams ship confidently."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <Card className="p-8">
          <p className="text-base leading-8 text-slate-300 sm:text-lg">
            I specialize in production-grade web applications where frontend quality and backend depth
            both matter. That means thoughtful component architecture, fast data flows, resilient APIs,
            and performance work that improves both user experience and team velocity.
          </p>
        </Card>

        <div className="grid gap-4">
          {aboutHighlights.map((item, index) => (
            <motion.div key={item.title} {...getAnimation(cardReveal(index * 0.08))}>
              <Card className="h-full p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">{item.kicker}</p>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

export default memo(About)
