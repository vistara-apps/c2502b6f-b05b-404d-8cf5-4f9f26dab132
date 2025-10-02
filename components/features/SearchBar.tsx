'use client'

import { useState } from 'react'
import { Search, MapPin, Navigation } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  onSearch: (origin: string, destination: string) => void
  className?: string
}

export function SearchBar({ onSearch, className }: SearchBarProps) {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')

  const handleSearch = () => {
    if (origin.trim() && destination.trim()) {
      onSearch(origin.trim(), destination.trim())
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const useCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you'd reverse geocode this
          setOrigin('Current Location')
        },
        (error) => {
          console.error('Error getting location:', error)
        }
      )
    }
  }

  return (
    <div className={cn('space-y-3', className)}>
      {/* Origin */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <MapPin size={16} className="text-muted" />
        </div>
        <input
          type="text"
          placeholder="From (e.g., Times Square)"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full pl-10 pr-12 py-3 bg-surface border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
        <button
          onClick={useCurrentLocation}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted hover:text-accent transition-colors"
          title="Use current location"
        >
          <Navigation size={16} />
        </button>
      </div>

      {/* Destination */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <MapPin size={16} className="text-muted" />
        </div>
        <input
          type="text"
          placeholder="To (e.g., Central Park)"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full pl-10 py-3 bg-surface border border-border rounded-lg text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
      </div>

      {/* Search Button */}
      <Button
        onClick={handleSearch}
        disabled={!origin.trim() || !destination.trim()}
        className="w-full py-3"
        variant="primary"
      >
        <Search size={16} className="mr-2" />
        Find Routes
      </Button>
    </div>
  )
}

