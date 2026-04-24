import { Suspense, useEffect } from 'react'
import Lenis from 'lenis'
import Home from './pages/Home'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1,
      smoothWheel: true,
      touchMultiplier: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    })

    let frame = 0

    const raf = (time) => {
      lenis.raf(time)
      frame = window.requestAnimationFrame(raf)
    }

    frame = window.requestAnimationFrame(raf)

    return () => {
      window.cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  return (
    <Suspense fallback={<div className="page-loader">Loading experience...</div>}>
      <Home />
    </Suspense>
  )
}

export default App
