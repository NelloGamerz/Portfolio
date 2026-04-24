import { memo } from 'react'
import { motion } from 'framer-motion'
import { sectionFade } from '../../utils/animations'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function SectionWrapper({ id, eyebrow, title, description, children, className = '' }) {
  const getAnimation = useScrollAnimation()
  const animation = getAnimation(sectionFade)

  return (
    <section id={id} className={`relative overflow-hidden py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...animation} className="mb-12 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
              {eyebrow}
            </span>
          </div>
          <div className="max-w-4xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">{description}</p>
          </div>
        </motion.div>
        {children}
      </div>
    </section>
  )
}

export default memo(SectionWrapper)
