import { useEffect, useRef, useState } from 'react'
import './TimeSlider.css'

const SIM_TIME_MIN = 60
const SIM_TIME_MAX = 9540

// SimTime 60 = March 1, 07:00. Each step of 60 = 1 hour.
const SIM_START = new Date(2025, 2, 1, 7, 0) // March 1, 07:00

function simTimeToLabel(simTime) {
  const hoursOffset = (simTime / 60) - 1
  const date = new Date(SIM_START.getTime() + hoursOffset * 60 * 60 * 1000)
  return date.toLocaleString('en-US', {
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

function TimeSlider({ simTime, onSimTimeChange }) {
  const [playing, setPlaying] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        onSimTimeChange(prev => {
          if (prev >= SIM_TIME_MAX) {
            setPlaying(false)
            return prev
          }
          return prev + 60
        })
      }, 200)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [playing])

  function handleReset() {
    setPlaying(false)
    onSimTimeChange(SIM_TIME_MIN)
  }

  return (
    <div className='time-slider'>
      <label>{simTimeToLabel(simTime)}</label>
      <input
        type='range'
        min={SIM_TIME_MIN}
        max={SIM_TIME_MAX}
        step={60}
        value={simTime}
        onChange={e => onSimTimeChange(Number(e.target.value))}
      />
      <div className='time-slider-buttons'>
        <button onClick={() => setPlaying(p => !p)}>
          {playing ? '⏸ Pause' : '▶ Play'}
        </button>
        <button onClick={handleReset}>⟳ Reset</button>
      </div>
    </div>
  )
}

export default TimeSlider
