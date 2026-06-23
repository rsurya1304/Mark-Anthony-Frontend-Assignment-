import { useEffect, useMemo, useState } from 'react'
import { Pause, Play, RotateCcw, Timer } from 'lucide-react'

const clampNumber = (value, max) => {
  const next = Number.parseInt(value || '0', 10)
  if (Number.isNaN(next)) return 0
  return Math.min(Math.max(next, 0), max)
}

const toSeconds = ({ hours, minutes, seconds }) =>
  hours * 3600 + minutes * 60 + seconds

const formatTime = (totalSeconds) => {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return [hours, minutes, seconds]
    .map((item) => item.toString().padStart(2, '0'))
    .join(':')
}

function TimerWidget() {
  const [duration, setDuration] = useState({ hours: 0, minutes: 5, seconds: 0 })
  const [timeLeft, setTimeLeft] = useState(toSeconds(duration))
  const [running, setRunning] = useState(false)
  const [message, setMessage] = useState('')

  const progress = useMemo(() => {
    const total = toSeconds(duration)
    if (!total) return 0
    return Math.round((timeLeft / total) * 100)
  }, [duration, timeLeft])

  useEffect(() => {
    if (!running) return undefined

    const interval = window.setInterval(() => {
      setTimeLeft((seconds) => {
        if (seconds <= 1) {
          window.clearInterval(interval)
          setRunning(false)
          setMessage("Time's up")
          return 0
        }

        return seconds - 1
      })
    }, 1000)

    return () => window.clearInterval(interval)
  }, [running])

  const handleDurationChange = (field, max) => (event) => {
    const nextDuration = {
      ...duration,
      [field]: clampNumber(event.target.value, max),
    }
    setDuration(nextDuration)
    if (!running) setTimeLeft(toSeconds(nextDuration))
    setMessage('')
  }

  const handleStart = () => {
    if (timeLeft === 0) {
      const next = toSeconds(duration)
      setTimeLeft(next)
      if (next === 0) return
    }

    setMessage('')
    setRunning(true)
  }

  const handleReset = () => {
    setRunning(false)
    setTimeLeft(toSeconds(duration))
    setMessage('')
  }

  return (
    <section className="widget timer-widget">
      <div className="widget-heading">
        <div>
          <p className="widget-label">Timer</p>
          <h2>Countdown watch</h2>
        </div>
        <Timer size={30} />
      </div>

      <div
        className="timer-display"
        style={{ '--progress': `${progress}%` }}
        aria-live="polite"
      >
        {formatTime(timeLeft)}
      </div>

      <div className="timer-inputs" aria-label="Set countdown duration">
        <label>
          <span>Hr</span>
          <input
            type="number"
            min="0"
            max="23"
            value={duration.hours}
            onChange={handleDurationChange('hours', 23)}
          />
        </label>
        <label>
          <span>Min</span>
          <input
            type="number"
            min="0"
            max="59"
            value={duration.minutes}
            onChange={handleDurationChange('minutes', 59)}
          />
        </label>
        <label>
          <span>Sec</span>
          <input
            type="number"
            min="0"
            max="59"
            value={duration.seconds}
            onChange={handleDurationChange('seconds', 59)}
          />
        </label>
      </div>

      <div className="button-row">
        {running ? (
          <button type="button" className="primary-action" onClick={() => setRunning(false)}>
            <Pause size={18} />
            Pause
          </button>
        ) : (
          <button type="button" className="primary-action" onClick={handleStart}>
            <Play size={18} />
            Start
          </button>
        )}
        <button type="button" className="ghost-action" onClick={handleReset}>
          <RotateCcw size={18} />
          Reset
        </button>
      </div>

      <p className="microcopy" aria-live="polite">
        {message || 'Ready for a focused session'}
      </p>
    </section>
  )
}

export default TimerWidget
