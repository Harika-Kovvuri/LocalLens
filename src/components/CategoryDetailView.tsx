import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Search, 
  Star, 
  MapPin, 
  Heart, 
  Navigation, 
  SlidersHorizontal, 
  Clock, 
  Sparkles,
  ChevronRight,
  Filter,
  CheckCircle2,
  Coffee,
  Utensils,
  Trees,
  Palette,
  ShoppingBag,
  Activity
} from 'lucide-react';
import { Place, CategoryId } from '../types';
import { CATEGORIES_CONFIG } from '../data/mockData';

interface CategoryDetailViewProps {
  categoryId: string;
  places: Place[];
  selectedCity: string;
  onBack: () => void;
  onSelectPlace: (place: Place) => void;
  savedPlaceIds: string[];
  onToggleSavePlace: (placeId: string) => void;
  onOpenDirections: (place: Place) => void;
}

export const CategoryDetailView: React.FC<CategoryDetailViewProps> = ({
  categoryId,
  places,
  selectedCity,
  onBack,
  onSelectPlace,
  savedPlaceIds,
  onToggleSavePlace,
  onOpenDirections
}) => {
  const [subFilter, setSubFilter] = useState('all');
  const [openNowOnly, setOpenNowOnly] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');

  const currentCategory = CATEGORIES_CONFIG.find(c => c.id === categoryId) || CATEGORIES_CONFIG[0];
  
  // Custom sub-filter chips depending on category
  const getSubFilterChips = () => {
    switch (categoryId) {
      case 'health-fitness':
        return [
          { id: 'all', label: 'All Services' },
          { id: 'urgent', label: 'Emergency 24/7' },
          { id: 'dental', label: 'Dental Emergency' },
          { id: 'pharmacy', label: 'Pharmacy On-Site' },
          { id: 'lab', label: 'Diagnostics Lab' },
        ];
      case 'cafes':
        return [
          { id: 'all', label: 'All Roasters' },
          { id: 'single-origin', label: 'Single-Origin Pour Over' },
          { id: 'matcha', label: 'Matcha & Tea' },
          { id: 'study', label: 'Study & WiFi' },
          { id: 'bakery', label: 'Artisan Pastries' },
        ];
      case 'food-drink':
        return [
          { id: 'all', label: 'All Cuisines' },
          { id: 'italian', label: 'Italian & Pasta' },
          { id: 'rooftop', label: 'Rooftops & Cocktails' },
          { id: 'patio', label: 'Outdoor Courtyard' },
          { id: 'natural-wine', label: 'Natural Wine' },
        ];
      case 'outdoors':
        return [
          { id: 'all', label: 'All Trails' },
          { id: 'sunset', label: 'Sunset Ocean Bluffs' },
          { id: 'coastal', label: 'Coastal Stairs' },
          { id: 'dog-friendly', label: 'Dog Friendly' },
        ];
      default:
        return [
          { id: 'all', label: 'All Spots' },
          { id: 'popular', label: 'Top Rated' },
          { id: 'staff-pick', label: 'Curator Pick' },
        ];
    }
  };

  const categoryPlaces = places.filter(p => {
    const isCategory = p.category === categoryId;
    const matchesSearch = 
      p.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(searchFilter.toLowerCase())) ||
      p.neighborhood.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesOpen = !openNowOnly || p.isOpen;
    return isCategory && matchesSearch && matchesOpen;
  });

  return (
    <div className="space-y-8 pb-16">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A]/60">
        <button onClick={onBack} className="hover:text-[#C5A059] transition-colors uppercase tracking-wider text-[10px]">
          Explore
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#1A1A1A]/30" />
        <span className="text-[#1A1A1A]/40 uppercase tracking-wider text-[10px]">Index</span>
        <ChevronRight className="w-3.5 h-3.5 text-[#1A1A1A]/30" />
        <span className="text-[#1A1A1A] font-serif font-bold">{currentCategory.name}</span>
      </nav>

      {/* Hero Category Banner */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg p-6 sm:p-10 bg-[#1A1A1A] text-white min-h-[220px] flex items-center border border-[#1A1A1A]/20">
        <img
          src={currentCategory.image}
          alt={currentCategory.name}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#1A1A1A]/85 to-transparent" />

        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
            <span>Chapter Archive • {selectedCity}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight">
            {currentCategory.name}
          </h1>

          <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed font-sans">
            {currentCategory.description}
          </p>

          <p className="text-xs text-[#C5A059] font-medium pt-1 uppercase tracking-wider text-[10px]">
            Displaying {categoryPlaces.length} verified listings
          </p>
        </div>
      </div>

      {/* Sub-Filters & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#1A1A1A]/10 shadow-xs">
        
        {/* Quick Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
          {getSubFilterChips().map((chip) => (
            <button
              key={chip.id}
              onClick={() => setSubFilter(chip.id)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wide whitespace-nowrap transition-all ${
                subFilter === chip.id
                  ? 'bg-[#1A1A1A] text-white shadow-xs'
                  : 'bg-[#F9F8F6] text-[#1A1A1A]/70 border border-[#1A1A1A]/10 hover:border-[#C5A059]'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Search inside category & Open Now toggle */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-56">
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search within category..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#F9F8F6] border border-[#1A1A1A]/10 rounded-xl focus:border-[#C5A059] focus:outline-hidden"
            />
            <Search className="w-3.5 h-3.5 text-[#1A1A1A]/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>

          <button
            onClick={() => setOpenNowOnly(!openNowOnly)}
            className={`px-3 py-1.5 text-[11px] font-bold rounded-xl border transition-all flex items-center gap-1.5 ${
              openNowOnly
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : 'bg-white text-[#1A1A1A]/70 border-[#1A1A1A]/10 hover:bg-[#F9F8F6]'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${openNowOnly ? 'bg-emerald-600' : 'bg-[#1A1A1A]/20'}`} />
            <span>Open Now</span>
          </button>
        </div>

      </div>

      {/* Main Content Grid & Side Map Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Results Cards List */}
        <div className="lg:col-span-8 space-y-4">
          {categoryPlaces.length > 0 ? (
            categoryPlaces.map((place) => {
              const isSaved = savedPlaceIds.includes(place.id);
              return (
                <div
                  key={place.id}
                  className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] hover:shadow-lg transition-all flex flex-col sm:flex-row gap-5 group"
                >
                  <div className="relative sm:w-48 h-44 sm:h-auto rounded-xl overflow-hidden bg-[#F9F8F6] shrink-0">
                    <img
                      src={place.coverPhoto}
                      alt={place.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSavePlace(place.id);
                      }}
                      className={`absolute top-2.5 right-2.5 p-1.5 rounded-full backdrop-blur-md transition-all ${
                        isSaved ? 'bg-[#C5A059] text-[#1A1A1A]' : 'bg-white/90 text-[#1A1A1A]'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-md">
                          {place.cuisineOrType}
                        </span>
                        <div className="flex items-center gap-1 text-xs font-bold text-[#1A1A1A] font-serif">
                          <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                          <span>{place.rating}</span>
                          <span className="text-[#1A1A1A]/40 font-normal font-sans text-[10px]">({place.reviewCount})</span>
                        </div>
                      </div>

                      <h3 
                        onClick={() => onSelectPlace(place)}
                        className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors cursor-pointer mt-1.5 font-serif"
                      >
                        {place.name}
                      </h3>

                      <p className="text-xs text-[#1A1A1A]/70 mt-1 leading-relaxed line-clamp-2 font-sans">
                        {place.description}
                      </p>

                      <div className="flex items-center gap-3 text-xs text-[#1A1A1A]/60 mt-2 font-medium">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                          {place.neighborhood}
                        </span>
                        <span>•</span>
                        <span>{place.distance}</span>
                        <span>•</span>
                        <span className="text-emerald-800 font-semibold">{place.hoursToday}</span>
                      </div>
                    </div>

                    <div className="pt-3 mt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {place.amenities.slice(0, 2).map((a, i) => (
                          <span key={i} className="text-[10px] font-medium bg-[#F9F8F6] text-[#1A1A1A]/70 border border-[#1A1A1A]/10 px-2 py-0.5 rounded-md">
                            {a}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onOpenDirections(place)}
                          className="p-2 text-[#1A1A1A]/60 hover:text-[#C5A059] hover:bg-[#F9F8F6] rounded-xl transition-colors"
                          title="Get Route"
                        >
                          <Navigation className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onSelectPlace(place)}
                          className="px-3.5 py-1.5 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#1A1A1A]/10 text-[#1A1A1A]/50">
              <p className="text-sm font-serif">No places found in this chapter matching your filters.</p>
              <button
                onClick={() => {
                  setSubFilter('all');
                  setSearchFilter('');
                  setOpenNowOnly(false);
                }}
                className="mt-3 text-xs font-bold text-[#C5A059] uppercase tracking-wider hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Right Sticky Interactive Category Mini-Map Preview */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 bg-white rounded-2xl border border-[#1A1A1A]/10 p-4 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#1A1A1A] font-serif flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C5A059]" />
                <span>Territory Overview</span>
              </h3>
              <span className="text-[11px] font-bold uppercase text-[#1A1A1A]/50">{categoryPlaces.length} locations</span>
            </div>

            {/* Map Preview Canvas */}
            <div className="relative h-64 rounded-xl overflow-hidden bg-[#F4F3F0] border border-[#1A1A1A]/10">
              <svg className="w-full h-full" viewBox="0 0 400 300">
                <rect width="400" height="300" fill="#F9F8F6" />
                <path d="M 0 0 L 80 0 C 120 100 80 200 120 300 L 0 300 Z" fill="#E5EBF2" />
                <path d="M 120 150 L 380 160" stroke="#D9D5CC" strokeWidth="4" fill="none" />
                <path d="M 220 0 L 240 300" stroke="#D9D5CC" strokeWidth="4" fill="none" />
              </svg>

              {/* Pins */}
              {categoryPlaces.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectPlace(p)}
                  style={{
                    top: `${p.coordinates.mapY}%`,
                    left: `${p.coordinates.mapX}%`
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                >
                  <div className="w-7 h-7 rounded-xl bg-[#1A1A1A] text-[#C5A059] flex items-center justify-center shadow-md border border-[#C5A059]/40 hover:scale-125 transition-transform">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#1A1A1A]/60 leading-relaxed font-sans">
              All locations are clustered within 2.5 miles of central {selectedCity}. Click any pin to inspect verified hours and reviews.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
