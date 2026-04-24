import { memo } from 'react'

function Button({ children, className = '', variant = 'primary', ...props }) {
  const variants = {
    primary:
      'bg-cyan-300 text-slate-950 shadow-[0_20px_50px_rgba(34,211,238,0.25)] hover:-translate-y-0.5',
    secondary:
      'border border-white/10 bg-white/5 text-white hover:-translate-y-0.5 hover:bg-white/10',
  }

  return (
    <button
      type="button"
      className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default memo(Button)
