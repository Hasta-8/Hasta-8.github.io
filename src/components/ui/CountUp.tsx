import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const NUMBER = /\d+(?:[.,]\d+)*/g

/**
 * Shows `value` exactly as written, but counts its numbers up from zero the first
 * time it scrolls into view ("87.33%", "12 / 12", "0.80"). Screen readers get the
 * final text only.
 */
export default function CountUp({ value, duration = 1.4 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const numbers = [...value.matchAll(NUMBER)].map((m) => m[0])
  const countable = numbers.length > 0 && numbers.every((n) => !n.includes(','))
  const [progress, setProgress] = useState(countable && !reduce ? 0 : 1)

  useEffect(() => {
    if (!inView || !countable || reduce) return
    const controls = animate(0, 1, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: setProgress })
    return () => controls.stop()
  }, [inView, countable, reduce, duration])

  const text =
    progress >= 1
      ? value
      : value.replace(NUMBER, (n) => {
          const decimals = n.split('.')[1]?.length ?? 0
          return (Number(n) * progress).toFixed(decimals)
        })

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{text}</span>
    </span>
  )
}
