import { useEffect, useState } from 'react'
import './AreaChart.css'

function AreaChart({ areaBySimTime, simTime }) {
  const [acres, setAcres] = useState(0)

  useEffect(() => {
    setAcres(0)
  }, [areaBySimTime])

  useEffect(() => {
    const current = areaBySimTime[simTime]
    if (current !== undefined) {
      setAcres(current)
    }
  }, [simTime, areaBySimTime])

  return (
    <div className='area-chart'>
      <div className='area-chart-title'>Burn Area</div>
      <div className='area-chart-value'>{acres.toFixed(1)} acres</div>
    </div>
  )
}

export default AreaChart
