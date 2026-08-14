import React, { useState, useRef } from 'react';
import { 
  Search, 
  MapPin, 
  Star, 
  Heart, 
  Navigation, 
  Compass, 
  Plus, 
  Minus, 
  Layers, 
  SlidersHorizontal,
  Sparkles,
  ExternalLink,
  Phone,
  Clock,
  X,
  Coffee,
  Utensils,
  Trees,
  Palette,
  ShoppingBag,
  Activity,
  Maximize2
} from 'lucide-react';
import { Place } from '../types';

interface MapViewProps {
  places: Place[];
  selectedCity: string;
  onSelectPlace: (place: Place) => void;
  savedPlaceIds: string[];
  onToggleSavePlace: (placeId: string) => void;
  onOpenDirections: (place: Place) => void;
}

export const MapView: React.FC<MapViewProps> = ({
  places,
  selectedCity,
  onSelectPlace,
  savedPlaceIds,
  onToggleSavePlace,
  onOpenDirections
}) => {
  const [mapSearch, setMapSearch] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');
  const [selectedMapPlace, setSelectedMapPlace] = useState<Place | null>(places[0] || null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [mapType, setMapType] = useState<'streets' | 'satellite'>('streets');
  const [hoveredPlaceId, setHoveredPlaceId] = useState<string | null>(null);

  const filterChips = [
    { id: 'all', label: 'All Places' },
    { id: 'cafes', label: 'Cafes' },
    { id: 'food-drink', label: 'Dining' },
    { id: 'outdoors', label: 'Parks & Trails' },
    { id: 'arts-culture', label: 'Galleries' },
    { id: 'shopping', label: 'Boutiques' },
    { id: 'health-fitness', label: 'Health' },
  ];

  const filteredPlaces = places.filter(p => {
    const matchesCategory = selectedCategoryFilter === 'all' || p.category === selectedCategoryFilter;
    const matchesSearch = 
      p.name.toLowerCase().includes(mapSearch.toLowerCase()) ||
      p.neighborhood.toLowerCase().includes(mapSearch.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(mapSearch.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getPinColor = (category: string) => {
    switch (category) {
      case 'cafes': return 'bg-[#1A1A1A] border-[#C5A059] text-[#C5A059]';
      case 'food-drink': return 'bg-[#1A1A1A] border-[#C5A059] text-[#C5A059]';
      case 'outdoors': return 'bg-[#1A1A1A] border-[#C5A059] text-[#C5A059]';
      case 'arts-culture': return 'bg-[#1A1A1A] border-[#C5A059] text-[#C5A059]';
      case 'shopping': return 'bg-[#1A1A1A] border-[#C5A059] text-[#C5A059]';
      case 'health-fitness': return 'bg-[#1A1A1A] border-[#C5A059] text-[#C5A059]';
      default: return 'bg-[#1A1A1A] border-[#C5A059] text-white';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'cafes': return <Coffee className="w-3.5 h-3.5" />;
      case 'food-drink': return <Utensils className="w-3.5 h-3.5" />;
      case 'outdoors': return <Trees className="w-3.5 h-3.5" />;
      case 'arts-culture': return <Palette className="w-3.5 h-3.5" />;
      case 'shopping': return <ShoppingBag className="w-3.5 h-3.5" />;
      case 'health-fitness': return <Activity className="w-3.5 h-3.5" />;
      default: return <MapPin className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-[#1A1A1A]/10 shadow-sm overflow-hidden min-h-[calc(100vh-140px)] flex flex-col lg:flex-row">
      
      {/* Left Places List Panel */}
      <div className="w-full lg:w-[420px] xl:w-[460px] border-b lg:border-b-0 lg:border-r border-[#1A1A1A]/10 flex flex-col h-[500px] lg:h-auto bg-[#F9F8F6]">
        
        {/* Panel Header & Search */}
        <div className="p-4 bg-white border-b border-[#1A1A1A]/10 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C5A059]" />
              <h2 className="text-base font-bold text-[#1A1A1A] font-serif">
                Atlas Directory • {selectedCity}
              </h2>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/60 bg-[#F9F8F6] border border-[#1A1A1A]/10 px-2.5 py-1 rounded-full">
              {filteredPlaces.length} entries
            </span>
          </div>

          {/* Search Box */}
          <div className="relative">
            <input
              type="text"
              value={mapSearch}
              onChange={(e) => setMapSearch(e.target.value)}
              placeholder="Filter by name, neighborhood, tag..."
              className="w-full pl-9 pr-8 py-2 bg-[#F9F8F6] focus:bg-white text-xs text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 rounded-xl border border-[#1A1A1A]/10 focus:border-[#C5A059] focus:outline-hidden transition-all"
            />
            <Search className="w-3.5 h-3.5 text-[#1A1A1A]/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            {mapSearch && (
              <button 
                onClick={() => setMapSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40 hover:text-[#1A1A1A]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {filterChips.map((chip) => (
              <button
                key={chip.id}
                onClick={() => setSelectedCategoryFilter(chip.id)}
                className={`px-3 py-1 text-[11px] font-bold tracking-wide rounded-full whitespace-nowrap transition-all shrink-0 ${
                  selectedCategoryFilter === chip.id
                    ? 'bg-[#1A1A1A] text-white shadow-xs'
                    : 'bg-[#F9F8F6] text-[#1A1A1A]/70 border border-[#1A1A1A]/10 hover:border-[#C5A059]'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Place Cards Scrollable List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredPlaces.length > 0 ? (
            filteredPlaces.map((place) => {
              const isSelected = selectedMapPlace?.id === place.id;
              const isSaved = savedPlaceIds.includes(place.id);

              return (
                <div
                  key={place.id}
                  onClick={() => setSelectedMapPlace(place)}
                  onMouseEnter={() => setHoveredPlaceId(place.id)}
                  onMouseLeave={() => setHoveredPlaceId(null)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex gap-3.5 ${
                    isSelected
                      ? 'bg-white border-[#C5A059] shadow-md ring-1 ring-[#C5A059]/40'
                      : 'bg-white border-[#1A1A1A]/10 hover:border-[#C5A059] hover:shadow-xs'
                  }`}
                >
                  <img
                    src={place.coverPhoto}
                    alt={place.name}
                    className="w-24 h-24 rounded-xl object-cover shrink-0"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[9px] font-bold tracking-wider uppercase text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-md truncate">
                          {place.categoryName}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSavePlace(place.id);
                          }}
                          className={`p-1 rounded-full transition-colors ${
                            isSaved ? 'text-[#C5A059]' : 'text-[#1A1A1A]/30 hover:text-[#1A1A1A]'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <h4 className="text-sm font-bold text-[#1A1A1A] font-serif mt-1 truncate">
                        {place.name}
                      </h4>

                      <p className="text-[11px] text-[#1A1A1A]/60 truncate mt-0.5 font-sans">
                        {place.neighborhood} • {place.distance}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#1A1A1A]/10 mt-2">
                      <div className="flex items-center gap-1 text-xs font-bold text-[#1A1A1A] font-serif">
                        <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                        <span>{place.rating}</span>
                        <span className="text-[#1A1A1A]/40 font-normal font-sans text-[10px]">({place.reviewCount})</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenDirections(place);
                          }}
                          className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70 bg-[#F9F8F6] border border-[#1A1A1A]/10 hover:border-[#C5A059] rounded-lg transition-colors flex items-center gap-1"
                        >
                          <Navigation className="w-3 h-3 text-[#C5A059]" />
                          <span>Route</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectPlace(place);
                          }}
                          className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] rounded-lg transition-colors"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-[#1A1A1A]/50 text-xs">
              <p>No places found matching your filter.</p>
              <button 
                onClick={() => {
                  setSelectedCategoryFilter('all');
                  setMapSearch('');
                }}
                className="mt-2 text-[#C5A059] font-bold uppercase tracking-wider text-[11px] hover:underline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right Interactive Vector Map Stage */}
      <div className="flex-1 relative bg-[#F4F3F0] overflow-hidden min-h-[450px] lg:min-h-[600px] flex items-center justify-center select-none">
        
        {/* Map Background Canvas Simulation */}
        <div 
          className={`absolute inset-0 transition-transform duration-300 ${
            mapType === 'satellite' ? 'bg-[#1A1A1A]' : 'bg-[#F4F3F0]'
          }`}
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Simulated Geographic Elements: Coastline, Roads, Green Parks */}
          <svg className="w-full h-full" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke={mapType === 'satellite' ? '#2A2A2A' : '#E8E5DF'} strokeWidth="0.8" />
              </pattern>
            </defs>

            {/* Base landmass */}
            <rect width="1000" height="700" fill={mapType === 'satellite' ? '#141414' : '#F9F8F6'} />
            <rect width="1000" height="700" fill="url(#grid-pattern)" />

            {/* Water Bay & Ocean on Left */}
            <path
              d="M 0 0 L 220 0 C 260 140 180 240 240 380 C 280 480 180 580 230 700 L 0 700 Z"
              fill={mapType === 'satellite' ? '#0D1117' : '#E5EBF2'}
            />

            {/* Green Urban Parks */}
            <path
              d="M 280 200 C 350 180 400 230 380 300 C 350 340 270 310 280 200 Z"
              fill={mapType === 'satellite' ? '#1E2D24' : '#E3EAD8'}
              opacity="0.8"
            />
            <path
              d="M 550 420 C 650 400 680 490 620 540 C 560 560 520 480 550 420 Z"
              fill={mapType === 'satellite' ? '#1E2D24' : '#E3EAD8'}
              opacity="0.8"
            />

            {/* Major Arterial Roads & Highways */}
            <path d="M 240 100 Q 500 250 850 180" fill="none" stroke="#D3A252" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
            <path d="M 350 0 L 500 700" fill="none" stroke="#F9F8F6" strokeWidth="6" />
            <path d="M 350 0 L 500 700" fill="none" stroke="#D9D5CC" strokeWidth="2.5" />
            <path d="M 150 350 L 950 380" fill="none" stroke="#F9F8F6" strokeWidth="6" />
            <path d="M 150 350 L 950 380" fill="none" stroke="#D9D5CC" strokeWidth="2.5" />
            <path d="M 680 100 L 720 650" fill="none" stroke="#E2DDD5" strokeWidth="2" />
            <path d="M 250 500 L 880 510" fill="none" stroke="#E2DDD5" strokeWidth="2" />

            {/* Neighborhood Labels */}
            <text x="320" y="270" fill="#9E988D" fontSize="12" fontWeight="bold" letterSpacing="3" fontFamily="Playfair Display, serif">PRESIDIO</text>
            <text x="460" y="470" fill="#9E988D" fontSize="12" fontWeight="bold" letterSpacing="3" fontFamily="Playfair Display, serif">MISSION DISTRICT</text>
            <text x="640" y="240" fill="#9E988D" fontSize="12" fontWeight="bold" letterSpacing="3" fontFamily="Playfair Display, serif">NORTH BEACH</text>
            <text x="680" y="420" fill="#9E988D" fontSize="12" fontWeight="bold" letterSpacing="3" fontFamily="Playfair Display, serif">SOMA & DOWNTOWN</text>
          </svg>

          {/* User Live GPS Location Pulse Beacon */}
          <div className="absolute top-[46%] left-[48%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-8 h-8 rounded-full bg-[#C5A059]/40 animate-pulse" />
              <span className="relative w-3.5 h-3.5 bg-[#1A1A1A] rounded-full ring-2 ring-[#C5A059] shadow-md" />
            </div>
            <div className="absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1A1A1A] text-[#C5A059] text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-widest border border-[#C5A059]/30">
              Current Station
            </div>
          </div>

          {/* Interactive Place Markers */}
          {filteredPlaces.map((place) => {
            const isSelected = selectedMapPlace?.id === place.id;
            const isHovered = hoveredPlaceId === place.id;

            return (
              <div
                key={place.id}
                onClick={() => setSelectedMapPlace(place)}
                style={{
                  top: `${place.coordinates.mapY}%`,
                  left: `${place.coordinates.mapX}%`
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 transition-all duration-200 ${
                  isSelected ? 'scale-125 z-40' : 'hover:scale-110'
                }`}
              >
                <div className="relative group">
                  {/* Pin Circle / Icon */}
                  <div
                    className={`w-9 h-9 rounded-2xl flex items-center justify-center shadow-lg border-2 transition-all ${getPinColor(
                      place.category
                    )} ${isSelected ? 'ring-4 ring-[#C5A059]/50 shadow-xl bg-[#C5A059] text-[#1A1A1A]' : ''}`}
                  >
                    {getCategoryIcon(place.category)}
                  </div>

                  {/* Pin Point Pointer */}
                  <div className="w-2 h-2 bg-[#1A1A1A] rotate-45 mx-auto -mt-1 shadow-xs" />

                  {/* Marker Tooltip Name Label */}
                  <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-1 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#1A1A1A] text-white text-[10px] font-serif font-bold shadow-md transition-opacity pointer-events-none border border-white/10 ${
                    isSelected || isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                    {place.name}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Place Bottom/Floating Popup Card */}
        {selectedMapPlace && (
          <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:w-[380px] bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-[#1A1A1A]/10 z-40 animate-in fade-in slide-in-from-bottom-3 duration-200">
            <button
              onClick={() => setSelectedMapPlace(null)}
              className="absolute top-3 right-3 text-[#1A1A1A]/40 hover:text-[#1A1A1A] p-1"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex gap-3">
              <img
                src={selectedMapPlace.coverPhoto}
                alt={selectedMapPlace.name}
                className="w-20 h-20 rounded-xl object-cover shrink-0"
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#C5A059]">
                  <span>{selectedMapPlace.categoryName}</span>
                  <span>•</span>
                  <span>{selectedMapPlace.priceLevel}</span>
                </div>

                <h3 className="text-sm font-bold text-[#1A1A1A] truncate mt-0.5 font-serif">
                  {selectedMapPlace.name}
                </h3>

                <div className="flex items-center gap-2 text-xs text-[#1A1A1A]/70 mt-1">
                  <span className="flex items-center gap-0.5 font-bold text-[#1A1A1A] font-serif">
                    <Star className="w-3 h-3 fill-[#C5A059] text-[#C5A059]" />
                    {selectedMapPlace.rating}
                  </span>
                  <span>•</span>
                  <span>{selectedMapPlace.neighborhood}</span>
                  <span>•</span>
                  <span className="text-emerald-800 font-semibold">Open</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-[#1A1A1A]/10">
              <span className="text-[11px] text-[#1A1A1A]/60 font-medium truncate">
                📍 {selectedMapPlace.address}
              </span>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => onOpenDirections(selectedMapPlace)}
                  className="px-3 py-1.5 bg-[#F9F8F6] hover:bg-[#C5A059]/20 text-[#1A1A1A] font-bold text-[10px] uppercase tracking-wider rounded-xl border border-[#1A1A1A]/10 transition-colors flex items-center gap-1"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Route</span>
                </button>
                <button
                  onClick={() => onSelectPlace(selectedMapPlace)}
                  className="px-3 py-1.5 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white font-bold text-[10px] uppercase tracking-wider rounded-xl transition-colors"
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Map Control Buttons (Floating Top-Right) */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-40">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-lg border border-[#1A1A1A]/10 overflow-hidden flex flex-col">
            <button
              onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2.0))}
              className="p-2.5 hover:bg-[#F9F8F6] text-[#1A1A1A] transition-colors border-b border-[#1A1A1A]/10"
              title="Zoom In"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
              className="p-2.5 hover:bg-[#F9F8F6] text-[#1A1A1A] transition-colors"
              title="Zoom Out"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setMapType(mapType === 'streets' ? 'satellite' : 'streets')}
            className={`p-2.5 rounded-2xl shadow-lg border transition-all ${
              mapType === 'satellite'
                ? 'bg-[#1A1A1A] text-[#C5A059] border-[#C5A059]/40'
                : 'bg-white/95 backdrop-blur-md text-[#1A1A1A] border-[#1A1A1A]/10 hover:bg-white'
            }`}
            title="Toggle Map Style"
          >
            <Layers className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setZoomLevel(1);
              setSelectedMapPlace(places[0] || null);
            }}
            className="p-2.5 bg-white/95 backdrop-blur-md hover:bg-white text-[#1A1A1A] rounded-2xl shadow-lg border border-[#1A1A1A]/10 transition-all"
            title="Recenter Map"
          >
            <Compass className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
