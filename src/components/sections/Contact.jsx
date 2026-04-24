import { memo } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import Button from '../ui/Button'
import Card from '../ui/Card'
import SectionWrapper from '../ui/SectionWrapper'
import { socials } from '../../utils/constants'
import { cardReveal } from '../../utils/animations'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'

function Contact() {
  const getAnimation = useScrollAnimation()

  return (
    <SectionWrapper
      id="contact"
      eyebrow="Contact"
      title="Let’s build a product that feels fast, thoughtful, and built to scale."
      description="I’m open to full-stack roles, architecture-heavy product work, and opportunities where engineering quality is treated as part of the product itself."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
        <motion.div {...getAnimation(cardReveal(0))}>
          <Card className="p-6 sm:p-8">
            <h3 className="text-2xl font-semibold text-white">Start a conversation</h3>
            <form className="mt-6 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">Name</span>
                <input className="input-field" type="text" placeholder="Your name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">Email</span>
                <input className="input-field" type="email" placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-slate-400">Project brief</span>
                <textarea
                  className="input-field min-h-36 resize-none"
                  placeholder="Tell me about the product, team, or challenge."
                />
              </label>
              <Button className="w-full justify-center sm:w-auto">
                Send Inquiry
                <ArrowUpRight size={16} />
              </Button>
            </form>
          </Card>
        </motion.div>

        <motion.div {...getAnimation(cardReveal(0.08))} className="space-y-6">
          <Card className="p-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
              <Mail size={20} />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-white">Direct contact</h3>
            <a
              href="mailto:karanpareek1112@gmail.com"
              className="mt-3 inline-flex text-base text-slate-300 transition hover:text-white"
            >
              karanpareek1112@gmail.com
            </a>
            <div className="mt-6 space-y-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Best fit</p>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Teams building high-performance products, platform foundations, realtime systems, or API-heavy
              applications where frontend quality and backend architecture both matter.
            </p>
          </Card>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default memo(Contact)
