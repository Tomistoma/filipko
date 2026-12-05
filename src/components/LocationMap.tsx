import { useEffect, useRef } from 'react'

// Workshop location: U Elektry 650/2, 198 00 Praha 9 (from OpenStreetMap)
const POSITION: [number, number] = [50.1013815, 14.5205999]
const ZOOM = 15
const GOOGLE_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=U+Elektry+650%2F2%2C+198+00+Praha+9'

// Stadia Maps "Alidade Smooth Dark" raster tiles ({r} = @2x on retina screens).
// Stadia authenticates by domain: the production domain must be registered in the
// Stadia dashboard; localhost works without it.
const TILE_URL = 'https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png'
const ATTRIBUTION =
  '&copy; <a href="https://stadiamaps.com/" target="_blank" rel="noopener">Stadia Maps</a> ' +
  '&copy; <a href="https://openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> ' +
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'

export default function LocationMap() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let map: import('leaflet').Map | undefined
    let cancelled = false

    // Leaflet is loaded only on the pages that show the map
    Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')]).then(([{ default: L }]) => {
      if (cancelled || !containerRef.current) return

      map = L.map(containerRef.current, {
        center: POSITION,
        zoom: ZOOM,
        scrollWheelZoom: false, // don't hijack page scrolling
        dragging: !L.Browser.mobile, // on phones one finger scrolls the page, not the map
        zoomControl: true,
      })

      L.tileLayer(TILE_URL, { attribution: ATTRIBUTION, maxZoom: 20 }).addTo(map)

      // Light dot with a soft ring, matching the site's stone colors
      const icon = L.divIcon({
        className: '',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
        html: '<div style="width:18px;height:18px;border-radius:50%;background:#fafaf9;box-shadow:0 0 0 6px rgba(250,250,249,0.25)"></div>',
      })
      L.marker(POSITION, { icon, title: 'Truhlářstvím za štěstím', keyboard: false })
        .addTo(map)
        .on('click', () => window.open(GOOGLE_MAPS_URL, '_blank', 'noopener'))
    })

    return () => {
      cancelled = true
      map?.remove()
    }
  }, [])

  return (
    <div className="m-map" style={{ position: 'relative', width: '100%', height: '420px', backgroundColor: '#1c1917' }}>
      <div ref={containerRef} style={{ position: 'absolute', inset: 0, backgroundColor: '#1c1917' }} />
      <a
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'absolute',
          right: '1rem',
          top: '1rem',
          zIndex: 1000,
          padding: '0.6rem 1.25rem',
          backgroundColor: '#fafaf9',
          color: '#1c1917',
          textDecoration: 'none',
          fontSize: '0.65rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          fontWeight: 500,
          borderRadius: '9999px',
        }}
      >
        Navigovat
      </a>
    </div>
  )
}
