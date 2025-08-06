"use client"

import { useState } from "react"
import { MapPin, Plus, Minus } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function InteractiveMap() {
  const [zoom, setZoom] = useState(15)
  const [isDragging, setIsDragging] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 1, 20))
  }

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 1, 10))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    const rect = e.currentTarget.getBoundingClientRect()
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const openInGoogleMaps = () => {
    const address = "Warsan, 3465 Road, Dubai, UAE"
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    window.open(googleMapsUrl, "_blank")
  }

  return (
    <div className="relative bg-gray-100 rounded-lg h-96 overflow-hidden border-2 border-gray-200">
      {/* Map Background */}
      <div 
        className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 relative cursor-move select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
            linear-gradient(45deg, transparent 49%, rgba(156, 163, 175, 0.1) 50%, transparent 51%)
          `,
          backgroundSize: `${zoom * 2}px ${zoom * 2}px, ${zoom * 3}px ${zoom * 3}px, ${zoom}px ${zoom}px`
        }}
      >
        {/* Roads/Streets */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-0 right-0 h-1 bg-gray-300"></div>
          <div className="absolute top-2/3 left-0 right-0 h-1 bg-gray-300"></div>
          <div className="absolute left-1/4 top-0 bottom-0 w-1 bg-gray-300"></div>
          <div className="absolute left-3/4 top-0 bottom-0 w-1 bg-gray-300"></div>
        </div>

        {/* Location Pin */}
        <div 
          className="absolute transform -translate-x-1/2 -translate-y-full"
          style={{
            left: '60%',
            top: '45%'
          }}
        >
          <div className="relative">
            <MapPin className="h-8 w-8 text-[#0070EF] drop-shadow-lg animate-bounce" fill="#0070EF" />
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg text-xs font-medium text-gray-800 whitespace-nowrap">
              WAFI PLUS CAR CARE
            </div>
          </div>
        </div>

        {/* Area Labels */}
        <div className="absolute top-4 left-4 bg-white/80 px-2 py-1 rounded text-xs font-medium text-gray-700">
          Warsan Area
        </div>
        <div className="absolute bottom-4 right-4 bg-white/80 px-2 py-1 rounded text-xs font-medium text-gray-700">
          Dubai, UAE
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <Button
          onClick={handleZoomIn}
          size="sm"
          className="w-8 h-8 p-0 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 shadow-sm"
        >
          <Plus className="h-4 w-4" />
        </Button>
        <Button
          onClick={handleZoomOut}
          size="sm"
          className="w-8 h-8 p-0 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 shadow-sm"
        >
          <Minus className="h-4 w-4" />
        </Button>
      </div>

      {/* Zoom Level Indicator */}
      <div className="absolute bottom-4 left-4 bg-white/90 px-2 py-1 rounded text-xs font-medium text-gray-700">
        Zoom: {zoom}
      </div>

      {/* Open in Google Maps Button */}
      <div className="absolute bottom-4 right-4">
        <Button
          onClick={openInGoogleMaps}
          size="sm"
          className="bg-[#0070EF] hover:bg-[#0070EF]/90 text-white text-xs"
        >
          Open in Google Maps
        </Button>
      </div>

      {/* Interactive Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-2 left-2 text-xs text-gray-500">
          Click and drag to explore • Use +/- to zoom
        </div>
      </div>
    </div>
  )
}
