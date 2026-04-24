import { memo, useCallback, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../utils/constants'
import Button from '../ui/Button'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = useCallback((targetId) => {
    document.getElementById(targetId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
    setIsOpen(false)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="glass-panel flex items-center justify-between rounded-full px-4 py-3 md:px-6">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-300 font-heading text-sm font-bold text-slate-950">
              KP
            </div>
            <div className="text-left">
              <p className="font-heading text-sm font-semibold text-white">Karan Pareek</p>
              <p className="text-xs text-slate-400">Software Developer</p>
            </div>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button onClick={() => scrollToSection('contact')}>Let&apos;s Talk</Button>
          </div>

          <button
            type="button"
            className="inline-flex rounded-full border border-white/10 p-2 text-slate-200 md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {isOpen ? (
          <div className="glass-panel mt-3 rounded-3xl p-3 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="rounded-2xl px-4 py-3 text-left text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
              <Button className="mt-2 w-full justify-center" onClick={() => scrollToSection('contact')}>
                Contact
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  )
}

export default memo(Navbar)
