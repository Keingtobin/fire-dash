import { useState, useEffect } from 'react'

import Map from './components/Map'
import TimeSlider from './components/TimeSlider'
import AreaChart from './components/AreaChart'

import './App.css'

function App() {
  const [simTime, setSimTime] = useState(60)
  const [areaBySimTime, setAreaBySimTime] = useState({})

  useEffect(() => {
    fetch('/fire_simp_1.geojson')
      .then(res => res.json())
      .then(data => {
        const lookup = {}
        for (const feat of data.features) {
          const { SimTime, Acres } = feat.properties
          lookup[SimTime] = (lookup[SimTime] ?? 0) + Acres
        }
        setAreaBySimTime(lookup)
      })
  }, [])

  return (
    <>
      <Map simTime={simTime} />
      <TimeSlider simTime={simTime} onSimTimeChange={setSimTime} />
      <AreaChart areaBySimTime={areaBySimTime} simTime={simTime} />
    </>
  )
}

export default App
