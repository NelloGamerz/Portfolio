import { memo } from 'react'

function Footer() {
  return (
    <footer className="relative z-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 px-4 py-8 text-sm text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="max-w-2xl">
          Designed to reflect production-grade frontend craft, scalable backend thinking, and a calm,
          high-performance product engineering style.
        </p>
        <p>2026 Karan Pareek.</p>
      </div>
    </footer>
  )
}

export default memo(Footer)
