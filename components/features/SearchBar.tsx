'use client';

import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

interface SearchBarProps {
  onSearch: (origin: string, destination: string) => void;
  defaultOrigin?: string;
  defaultDestination?: string;
}

export function SearchBar({ onSearch, defaultOrigin = '', defaultDestination = '' }: SearchBarProps) {
  const [origin, setOrigin] = useState(defaultOrigin);
  const [destination, setDestination] = useState(defaultDestination);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (origin && destination) {
      onSearch(origin, destination);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="relative">
        <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          placeholder="From (e.g., Home, Current Location)"
          className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-fg placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="relative">
        <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="To (e.g., Work, Airport)"
          className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-fg placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <button
        type="submit"
        className="w-full btn-primary flex items-center justify-center gap-2"
        disabled={!origin || !destination}
      >
        <Search size={18} />
        Search Routes
      </button>
    </form>
  );
}
