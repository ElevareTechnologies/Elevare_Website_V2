'use client'
import { useEffect, useRef, useState } from 'react'
import { stats } from '@/lib/data'

function Counter({ value, suffix, started }: { value: number; suffix: string; started: boolean }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    let start: number
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / 1800, 1)
      setCount(Math.floor(progress * value))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, value])
  return <>{count}{suffix}</>
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={ref} className="border-y border-white/5 bg-[#0d1628]/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
          {stats.map(s => (
            <div key={s.label} className="py-10 px-8 text-center">
              <p className="font-display text-4xl md:text-5xl text-white mb-1.5">
                <Counter value={s.value} suffix={s.suffix} started={started} />
              </p>
              <p className="text-slate-400 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
