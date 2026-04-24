import { memo } from 'react'
import { motion } from 'framer-motion'
import Card from '../ui/Card'
import SectionWrapper from '../ui/SectionWrapper'
import { experiences } from '../../utils/constants'
import { cardReveal } from '../../utils/animations'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function Experience() {
  const getAnimation = useScrollAnimation()

  return (
    <SectionWrapper
      id="experience"
      eyebrow="Experience"
      title="Roles focused on platform quality, delivery velocity, and resilient system design."
      description="This timeline reflects a pattern: building across the stack, improving reliability, and helping teams scale without losing clarity."
    >
      <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-cyan-300/70 before:to-white/5 sm:before:left-5">
        {experiences.map((item, index) => (
          <motion.div
            key={`${item.company}-${item.role}`}
            {...getAnimation(cardReveal(index * 0.08))}
            className="relative grid gap-4 pl-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start"
          >
            <div className="absolute left-0 top-6 h-8 w-8 rounded-full border border-cyan-300/20 bg-slate-950 p-1">
              <div className="h-full w-full rounded-full bg-cyan-300 shadow-[0_0_0_6px_rgba(34,211,238,0.12)]" />
            </div>

            <div className="pt-2">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">{item.period}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.role}</h3>
              <p className="mt-1 text-sm text-slate-400">{item.company}</p>
            </div>

            <Card className="p-6">
              <p className="text-sm leading-7 text-slate-300">{item.summary}</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-400">
                {item.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default memo(Experience)
