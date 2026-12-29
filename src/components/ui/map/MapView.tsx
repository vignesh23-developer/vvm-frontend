// // components/ui/map/MapView.tsx
// 'use client'

// import { GoogleMap, MarkerF, useJsApiLoader } from '@react-google-maps/api'
// import { useRef, useState } from 'react'

// type LatLng = { lat: number; lng: number }

// type MapViewProps = {
//   center: LatLng
//   zoom: number
//   markers: LatLng[]
//   onMapClick?: (lat: number, lng: number) => void
// }

// export default function MapView({ center, zoom, markers, onMapClick }: MapViewProps) {
//   const { isLoaded, loadError } = useJsApiLoader({
//     googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
//     libraries: ['places'],
//   })

//   const inputRef = useRef<HTMLInputElement>(null)
//   const [selectedPlace, setSelectedPlace] = useState<google.maps.places.PlaceResult | null>(null)

//   if (loadError) return <div>Error loading map</div>
//   if (!isLoaded) return <div>Loading map…</div>

//   const MY_BOUNDS = {
//     north: 13.5833, // ~13°35′N  :contentReference[oaicite:2]{index=2}
//     south: 8.0667, // ~8°4′N    :contentReference[oaicite:3]{index=3}
//     west: 76.3, // ~76°18′E  :contentReference[oaicite:4]{index=4}
//     east: 80.33, // ~80°20′E  :contentReference[oaicite:5]{index=5}
//   }

//   return (
//     <div>
//       <input ref={inputRef} placeholder="Start typing address…" style={{ width: '300px', padding: '8px' }} />

//       <GoogleMap
//         options={{
//           restriction: {
//             latLngBounds: MY_BOUNDS,
//             strictBounds: true,
//           },
//         }}
//         zoom={zoom}
//         center={center}
//         mapContainerStyle={{ width: '100%', height: '100%' }}
//         onClick={e => {
//           const lat = e.latLng?.lat() ?? 0
//           const lng = e.latLng?.lng() ?? 0
//           if (onMapClick) onMapClick(lat, lng)
//         }}
//       >
//         {markers.map((m: LatLng, idx: number) => (
//           <MarkerF key={idx} position={m} />
//         ))}
//       </GoogleMap>
//     </div>
//   )
// }

// components/ui/map/MapView.tsx
'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { GoogleMap, MarkerF, useJsApiLoader } from '@react-google-maps/api'

type LatLng = { lat: number; lng: number }

type MapViewProps = {
  center: LatLng
  zoom: number
  markers: LatLng[]
  onMapClick?: (lat: number, lng: number) => void
  ifTextSearch?: boolean
}

const MY_BOUNDS = {
  north: 13.5833,
  south: 8.0667,
  west: 76.3,
  east: 80.33,
}

export default function MapView({ center, zoom, markers, onMapClick, ifTextSearch }: MapViewProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
    libraries: ['places'],
  })

  const inputRef = useRef<HTMLInputElement>(null)
  const mapRef = useRef<google.maps.Map | null>(null)
  const onMapClickRef = useRef(onMapClick)
  const [selectedPlace, setSelectedPlace] = useState<google.maps.places.PlaceResult | null>(null)

  useEffect(() => {
    onMapClickRef.current = onMapClick
  }, [onMapClick])

  useEffect(() => {
    if (!isLoaded || !ifTextSearch || !inputRef.current) return

    const inputEl = inputRef.current
    const autocomplete = new google.maps.places.Autocomplete(inputEl, {
      fields: ['formatted_address', 'geometry', 'address_components'],
      componentRestrictions: { country: ['IN'] },
      bounds: MY_BOUNDS,
      strictBounds: false, // you can set true if you want strictly inside
    })

    const listener = autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace()
      setSelectedPlace(place)
      if (place.geometry?.location) {
        const lat = place.geometry.location.lat()
        const lng = place.geometry.location.lng()
        onMapClickRef.current?.(lat, lng)
      }
    })

    return () => {
      try {
        if (listener && typeof (listener as any).remove === 'function') {
          ;(listener as any).remove()
        }
        if ((google as any)?.maps?.event?.clearInstanceListeners) {
          ;(google as any).maps.event.clearInstanceListeners(autocomplete)
          ;(google as any).maps.event.clearInstanceListeners(inputEl)
        }
      } catch {
        // ignore cleanup errors
      }
    }
  }, [isLoaded, ifTextSearch])

  const handleMapLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map
  }, [])

  const handleMapUnmount = useCallback(() => {
    mapRef.current = null
  }, [])

  if (loadError) return <div>Error loading map</div>
  if (!isLoaded) return <div>Loading map…</div>

  const mapCenter = selectedPlace?.geometry?.location
    ? {
        lat: selectedPlace.geometry.location.lat(),
        lng: selectedPlace.geometry.location.lng(),
      }
    : center

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {ifTextSearch && <input ref={inputRef} placeholder="Start typing address…" className="w-full p-2 border border-gray-300 rounded-md mb-2.5" />}

      <div style={{ width: '100%', height: '85%' }}>
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          zoom={zoom}
          center={mapCenter}
          onLoad={handleMapLoad}
          onUnmount={handleMapUnmount}
          onClick={e => {
            const lat = e.latLng?.lat() ?? 0
            const lng = e.latLng?.lng() ?? 0
            onMapClickRef.current?.(lat, lng)
          }}
        >
          {markers.map((m: LatLng, idx: number) => (
            <MarkerF key={idx} position={m} />
          ))}

          {selectedPlace?.geometry?.location && (
            <MarkerF
              position={{
                lat: selectedPlace.geometry.location.lat(),
                lng: selectedPlace.geometry.location.lng(),
              }}
            />
          )}
        </GoogleMap>
      </div>
    </div>
  )
}
