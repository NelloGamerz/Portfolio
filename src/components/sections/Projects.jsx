import { memo } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'
import Card from '../ui/Card'
import SectionWrapper from '../ui/SectionWrapper'
import { projects } from '../../utils/constants'
import { cardReveal } from '../../utils/animations'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function Projects() {
  const getAnimation = useScrollAnimation()

  return (
    <SectionWrapper
      id="projects"
      eyebrow="Projects"
      title="Selected work shaped around scale, reliability, and measurable product impact."
      description="Every project here is presented with the same lens I use in production: architecture quality, delivery discipline, and outcomes the product team can feel."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div key={project.title} {...getAnimation(cardReveal(index * 0.08))}>
            <Card className="h-full p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Featured build</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{project.title}</h3>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
                  {project.kind}
                </div>
              </div>

              <p className="mt-4 text-base leading-8 text-slate-400">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-cyan-300/15 bg-cyan-300/10 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100">Impact</p>
                <p className="mt-3 text-sm leading-7 text-slate-200">{project.impact}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.live}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href={project.github}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                  <Code2 size={16} />
                </a>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default memo(Projects)
