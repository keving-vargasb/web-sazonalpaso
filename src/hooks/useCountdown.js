import { useEffect, useState } from 'react'

/**
 * Minutes left until the next `h:mm a.m./p.m.` moment described by `timeText`
 * (e.g. brand.pedidosHasta), or null once that time has passed for today.
 * Ticks every 30s so the hero's urgency chip stays live without polling hard.
 */
export function useCountdown(timeText) {
  const [minutesLeft, setMinutesLeft] = useState(() => minutesUntil(timeText))

  useEffect(() => {
    setMinutesLeft(minutesUntil(timeText))
    const id = window.setInterval(() => setMinutesLeft(minutesUntil(timeText)), 30000)
    return () => window.clearInterval(id)
  }, [timeText])

  return minutesLeft
}

function minutesUntil(timeText) {
  const match = /(\d{1,2}):(\d{2})\s*(a\.?\s?m\.?|p\.?\s?m\.?)/i.exec(timeText)
  if (!match) return null
  let hour = parseInt(match[1], 10)
  const isPM = /p/i.test(match[3])
  if (isPM && hour !== 12) hour += 12
  if (!isPM && hour === 12) hour = 0

  const now = new Date()
  const target = new Date(now)
  target.setHours(hour, parseInt(match[2], 10), 0, 0)
  const ms = target - now
  return ms > 0 ? Math.round(ms / 60000) : null
}
