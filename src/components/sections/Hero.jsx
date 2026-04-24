import { memo } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import { heroStats } from '../../utils/constants'
import { fadeInUp, staggerContainer } from '../../utils/animations'

function Hero() {
  const { scrollYProgress } = useScroll()
  const layerOneY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const layerTwoY = useTransform(scrollYProgress, [0, 1], [0, 180])
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 80])

  const scrollToSection = (targetId) => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="hero" className="relative overflow-hidden pt-32 sm:pt-36">
      <motion.div
        style={{ y: gridY }}
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:80px_80px] opacity-30 [mask-image:radial-gradient(circle_at_center,black,transparent_85%)]"
      />
      <motion.div
        style={{ y: layerOneY }}
        className="pointer-events-none absolute left-[-8rem] top-24 z-0 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
      />
      <motion.div
        style={{ y: layerTwoY }}
        className="pointer-events-none absolute right-[-6rem] top-40 z-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
              <Sparkles size={14} />
              Premium Engineering Portfolio
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-6xl"
            >
              Software developer building scalable systems, reliable APIs, and polished product experiences.
            </motion.h1>

            <motion.p variants={fadeInUp} className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              I work across React frontends, backend platforms, realtime infrastructure, and cloud-native
              delivery to create software that feels fast, resilient, and production-ready.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-4">
              <Button onClick={() => scrollToSection('projects')}>
                View Work
                <ArrowRight size={16} />
              </Button>
              <Button variant="secondary" onClick={() => scrollToSection('contact')}>
                Contact Me
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-10 grid gap-4 sm:grid-cols-3">
              {heroStats.map((item) => (
                <Card key={item.label} className="p-5">
                  <p className="font-heading text-2xl font-semibold text-white">{item.value}</p>
                  <p className="mt-2 text-sm text-slate-400">{item.label}</p>
                </Card>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card className="relative overflow-hidden p-6 sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_35%)]" />
              <div className="relative z-10">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                  <span>System Snapshot</span>
                  <span>2026</span>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    ['Frontend Layer', 'React systems, interaction design, accessibility, and performance-first UI architecture.'],
                    ['Backend Layer', 'Microservices, APIs, caching, queue orchestration, and observability-driven reliability.'],
                    ['Delivery Layer', 'Containers, CI/CD, event pipelines, and cloud-native operations with measurable outcomes.'],
                  ].map(([title, copy]) => (
                    <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">{title}</p>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{copy}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default memo(Hero)
