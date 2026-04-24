import { memo } from 'react'
import { motion } from 'framer-motion'
import Card from '../ui/Card'
import SectionWrapper from '../ui/SectionWrapper'
import { capabilities, skillCategories } from '../../utils/constants'
import { cardReveal } from '../../utils/animations'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function Skills() {
  const getAnimation = useScrollAnimation()

  return (
    <SectionWrapper
      id="skills"
      eyebrow="Skills"
      title="A standout stack built across product interfaces, backend systems, and cloud operations."
      description="This section is organized to stay readable at scale: category cards for core technologies and a separate capabilities layer for the architectural strengths behind them."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((category, index) => (
          <motion.div key={category.title} {...getAnimation(cardReveal(index * 0.08))}>
            <Card className="group h-full min-h-72 p-6 transition duration-300 hover:scale-[1.05] hover:border-cyan-300/30 hover:shadow-[0_25px_80px_rgba(34,211,238,0.15)]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                  <category.icon size={22} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  <p className="text-sm text-slate-400">{category.summary}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200"
                  >
                    <span className="mr-2 text-cyan-200">{skill.icon}</span>
                    {skill.name}
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4">
                {category.skills.slice(0, 3).map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-400">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-300/40 to-cyan-300"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.7 }}
                        transition={{ duration: 0.65, delay: 0.1 }}
                        style={{ width: `${skill.level}%`, transformOrigin: 'left center' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-10">
        <motion.div {...getAnimation(cardReveal(0.1))}>
          <Card className="p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Capabilities</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Architecture strengths beyond frameworks</h3>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-slate-400">
                The technologies matter, but so do the systems patterns behind them. These are the
                capabilities I lean on when building applications meant for growth and reliability.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {capabilities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:border-cyan-300/20 hover:bg-white/8"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                    <item.icon size={20} />
                  </div>
                  <h4 className="mt-4 text-lg font-semibold text-white">{item.title}</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default memo(Skills)
