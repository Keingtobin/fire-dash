import { useRef, useEffect } from 'react'
import mapboxgl from 'mapbox-gl'

import 'mapbox-gl/dist/mapbox-gl.css'
import './Map.css'

const SIM_TIME_MIN = 60

function Map({ simTime }) {

  const mapRef = useRef()
  const mapContainerRef = useRef()
  const mapLoaded = useRef(false)

  useEffect(() => {
    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN
    // Teller County, Colorado bounding box [SW, NE]
    const TELLER_COUNTY_BOUNDS = [[-105.56, 38.59], [-104.93, 39.01]]

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      maxBounds: TELLER_COUNTY_BOUNDS,
    })

    mapRef.current.on('load', () => {
      mapLoaded.current = true

      mapRef.current.addSource('fire-perimeters', {
        type: 'geojson',
        data: '/fire_simp_1.geojson',
      })

      mapRef.current.addLayer({
        id: 'fire-perimeters-fill',
        type: 'fill',
        source: 'fire-perimeters',
        filter: ['<=', ['get', 'SimTime'], SIM_TIME_MIN],
        paint: {
          'fill-color': [
            'interpolate',
            ['linear'],
            ['get', 'SimTime'],
            60,   '#ffff00',
            9540, '#ff0000',
          ],
          'fill-opacity': 0.7,
        },
      })
    })

    return () => {
      mapLoaded.current = false
      mapRef.current.remove()
    }
  }, [])

  useEffect(() => {
    if (!mapLoaded.current) return
    mapRef.current.setFilter('fire-perimeters-fill', ['<=', ['get', 'SimTime'], simTime])
  }, [simTime])

  return <div id='map-container' ref={mapContainerRef} />
}

export default Map
