import { useState, useEffect } from 'react'

import Map from './components/Map'
import TimeSlider from './components/TimeSlider'
import AreaChart from './components/AreaChart'
import FireSelector from './components/FireSelector'

import './App.css'

function App() {
  const [simTime, setSimTime] = useState(60)
  const [fireId, setFireId] = useState(1)
  const [areaBySimTime, setAreaBySimTime] = useState({})
  const [fireCenter, setFireCenter] = useState(null)

  useEffect(() => {
    fetch(`/fire_simp_${fireId}.geojson`)
      .then(res => res.json())
      .then(data => {
        const lookup = {}
        for (const feat of data.features) {
          const { SimTime, Acres } = feat.properties
          lookup[SimTime] = (lookup[SimTime] ?? 0) + Acres
        }
        setAreaBySimTime(lookup)

        const firstFeature = data.features.find(f => f.properties.SimTime === 60)
        if (firstFeature) {
          const [lng, lat] = firstFeature.geometry.coordinates[0][0]
          setFireCenter([lng, lat])
        }
      })
  }, [fireId])

  function handleFireChange(id) {
    setFireId(id)
    setSimTime(60)
  }

  return (
    <>
      <Map simTime={simTime} fireId={fireId} fireCenter={fireCenter} />
      <TimeSlider simTime={simTime} onSimTimeChange={setSimTime} />
      <AreaChart areaBySimTime={areaBySimTime} simTime={simTime} />
      <FireSelector selectedFire={fireId} onFireChange={handleFireChange} />
    </>
  )
}

export default App
