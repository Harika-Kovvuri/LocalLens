import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Star, 
  Heart, 
  Navigation, 
  SlidersHorizontal, 
  ChevronRight, 
  X, 
  Check, 
  ArrowUpDown,
  Filter,
  Sparkles,
  ChevronLeft
} from 'lucide-react';
import { Place, FilterState } from '../types';

interface SearchResultsViewProps {
  places: Place[];
  searchQuery: string;
  selectedCity: string;
  onSelectPlace: (place: Place) => void;
  savedPlaceIds: string[];
  onToggleSavePlace: (placeId: string) => void;
  onOpenDirections: (place: Place) => void;
  onBackToExplore: () => void;
}

export const SearchResultsView: React.FC<SearchResultsViewProps> = ({
  places,
  searchQuery,
  selectedCity,
  onSelectPlace,
  savedPlaceIds,
  onToggleSavePlace,
  onOpenDirections,
  onBackToExplore
}) => {
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);
  const [maxDistance, setMaxDistance] = useState<number>(10);
  const [minRating, setMinRating] = useState<number>(0);
  const [openNowOnly, setOpenNowOnly] = useState<boolean>(false);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'recommended' | 'rating' | 'distance' | 'price-asc'>('recommended');
  const [currentPage, setCurrentPage] = useState(1);

  const togglePrice = (price: string) => {
    setSelectedPrices(prev => 
      prev.includes(price) ? prev.filter(p => p !== price) : [...prev, price]
    );
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const clearAllFilters = () => {
    setSelectedPrices([]);
    setMaxDistance(10);
    setMinRating(0);
    setOpenNowOnly(false);
    setSelectedAmenities([]);
    setSortBy('recommended');
  };

  const activeFiltersCount = 
    selectedPrices.length + 
    (minRating > 0 ? 1 : 0) + 
    (openNowOnly ? 1 : 0) + 
    selectedAmenities.length +
    (maxDistance < 10 ? 1 : 0);

  // Filter & sort logic
  const filtered = places.filter(place => {
    const matchesQuery = 
      !searchQuery ||
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      place.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.cuisineOrType.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPrice = selectedPrices.length === 0 || selectedPrices.includes(place.priceLevel);
    const matchesDistance = place.distanceMiles <= maxDistance;
    const matchesRating = place.rating >= minRating;
    const matchesOpen = !openNowOnly || place.isOpen;
    const matchesAmenities = selectedAmenities.length === 0 || selectedAmenities.every(a => 
      place.amenities.some(item => item.toLowerCase().includes(a.toLowerCase()))
    );

    return matchesQuery && matchesPrice && matchesDistance && matchesRating && matchesOpen && matchesAmenities;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'distance') return a.distanceMiles - b.distanceMiles;
    if (sortBy === 'price-asc') return a.priceLevel.length - b.priceLevel.length;
    return b.reviewCount - a.reviewCount;
  });

  return (
    <div className="space-y-8 pb-16">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-serif text-[#1A1A1A]/60">
        <button onClick={onBackToExplore} className="hover:text-[#C5A059] transition-colors">
          Index
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#1A1A1A] font-bold">
          Search: "{searchQuery || 'All Local Spots'}" in {selectedCity}
        </span>
      </nav>

      {/* Main Grid: Sidebar Filters + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Filters Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-[#1A1A1A]/10 shadow-xs space-y-6">
            
            <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/10">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#C5A059]" />
                <h3 className="text-sm font-bold text-[#1A1A1A] font-serif uppercase tracking-wider text-[11px]">Filters</h3>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-[#C5A059] hover:underline"
                >
                  Clear All ({activeFiltersCount})
                </button>
              )}
            </div>

            {/* Price Range */}
            <div className="space-y-2.5">
              <label className="text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-wider block">Price Category</label>
              <div className="grid grid-cols-4 gap-1.5 font-serif">
                {['$', '$$', '$$$', '$$$$'].map((price) => (
                  <button
                    key={price}
                    onClick={() => togglePrice(price)}
                    className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                      selectedPrices.includes(price)
                        ? 'bg-[#1A1A1A] text-[#C5A059] border-[#1A1A1A]'
                        : 'bg-[#F9F8F6] hover:bg-white text-[#1A1A1A]/70 border-[#1A1A1A]/10'
                    }`}
                  >
                    {price}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Distance Slider */}
            <div className="space-y-2.5 font-sans">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-wider">Distance</span>
                <span className="text-[#C5A059] font-serif">Within {maxDistance} mi</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                step="0.5"
                value={maxDistance}
                onChange={(e) => setMaxDistance(parseFloat(e.target.value))}
                className="w-full accent-[#C5A059]"
              />
            </div>

            {/* Minimum Rating */}
            <div className="space-y-2.5 font-sans">
              <label className="text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-wider block">Minimum Appraisal</label>
              <div className="space-y-1.5 text-xs">
                {[
                  { value: 0, label: 'Any Rating' },
                  { value: 4.5, label: '4.5 ★ and higher (Superb)' },
                  { value: 4.8, label: '4.8 ★ and higher (Exceptional)' }
                ].map((opt) => (
                  <label key={opt.value} className="flex items-center gap-2 text-[#1A1A1A]/80 cursor-pointer">
                    <input
                      type="radio"
                      name="minRating"
                      checked={minRating === opt.value}
                      onChange={() => setMinRating(opt.value)}
                      className="accent-[#C5A059]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Open Now Toggle */}
            <div className="pt-2 border-t border-[#1A1A1A]/10 flex items-center justify-between font-sans">
              <span className="text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-wider">Open Now Only</span>
              <button
                onClick={() => setOpenNowOnly(!openNowOnly)}
                className={`w-10 h-5 rounded-full transition-colors relative ${
                  openNowOnly ? 'bg-emerald-700' : 'bg-[#1A1A1A]/20'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform transform ${
                    openNowOnly ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Features & Amenities Checkboxes */}
            <div className="space-y-2.5 pt-2 border-t border-[#1A1A1A]/10 font-sans">
              <label className="text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-wider block">Curated Amenities</label>
              <div className="space-y-2 text-xs text-[#1A1A1A]/70">
                {[
                  'Free High-Speed WiFi',
                  'Outdoor Garden Seating',
                  'Pet Friendly',
                  'Reservations Available',
                  'Wheelchair Accessible'
                ].map((item) => (
                  <label key={item} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedAmenities.includes(item)}
                      onChange={() => toggleAmenity(item)}
                      className="rounded-sm accent-[#C5A059]"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Search Results Main Grid */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Results Summary Bar & Sort */}
          <div className="bg-white p-4 rounded-2xl border border-[#1A1A1A]/10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-[#1A1A1A] font-serif">
                Showing {sorted.length} archives
              </h2>
              <p className="text-xs text-[#1A1A1A]/60 font-sans">
                Sorted by {sortBy.replace('-', ' ')}
              </p>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 font-sans">
              <span className="text-xs font-semibold text-[#1A1A1A]/60 uppercase tracking-wider text-[10px]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#F9F8F6] border border-[#1A1A1A]/10 rounded-xl px-3 py-1.5 text-xs font-semibold text-[#1A1A1A] focus:outline-hidden focus:border-[#C5A059]"
              >
                <option value="recommended">Most Recommended</option>
                <option value="rating">Highest Rating</option>
                <option value="distance">Closest Distance</option>
                <option value="price-asc">Price: Low to High</option>
              </select>
            </div>
          </div>

          {/* Active Filter Badges */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {selectedPrices.map(p => (
                <span key={p} className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#1A1A1A] text-[#C5A059] text-xs font-serif font-bold">
                  Price: {p}
                  <button onClick={() => togglePrice(p)}><X className="w-3 h-3" /></button>
                </span>
              ))}
              {minRating > 0 && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#1A1A1A] text-xs font-serif font-bold">
                  Rating: {minRating}★+
                  <button onClick={() => setMinRating(0)}><X className="w-3 h-3" /></button>
                </span>
              )}
              {openNowOnly && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold uppercase tracking-wider text-[10px]">
                  Open Now
                  <button onClick={() => setOpenNowOnly(false)}><X className="w-3 h-3 text-emerald-800" /></button>
                </span>
              )}
              {selectedAmenities.map(a => (
                <span key={a} className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/80 text-xs font-medium">
                  {a}
                  <button onClick={() => toggleAmenity(a)}><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
          )}

          {/* Places Grid (3 columns on large screens) */}
          {sorted.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {sorted.map((place) => {
                const isSaved = savedPlaceIds.includes(place.id);
                return (
                  <div
                    key={place.id}
                    className="bg-white rounded-2xl border border-[#1A1A1A]/10 hover:border-[#C5A059] hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group"
                  >
                    <div className="relative aspect-16/10 overflow-hidden bg-[#1A1A1A]/5">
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
                        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
                          isSaved ? 'bg-[#C5A059] text-[#1A1A1A]' : 'bg-white/90 text-[#1A1A1A]'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>

                      <div className="absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-md text-xs font-bold font-serif flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                        <span>{place.rating}</span>
                      </div>

                      <div className="absolute bottom-2.5 right-2.5 text-white text-xs font-serif font-bold drop-shadow-md">
                        {place.priceLevel} • {place.distance}
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-md border border-[#C5A059]/30">
                          {place.categoryName}
                        </span>

                        <h3
                          onClick={() => onSelectPlace(place)}
                          className="text-base font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors cursor-pointer mt-1 font-serif truncate"
                        >
                          {place.name}
                        </h3>

                        <p className="text-xs text-[#1A1A1A]/60 truncate mt-0.5 font-sans">
                          {place.neighborhood} • {place.cuisineOrType}
                        </p>
                      </div>

                      <div className="pt-3 mt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between font-sans">
                        <span className="text-xs text-emerald-800 font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                          {place.isOpen ? 'Open' : 'Closed'}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => onOpenDirections(place)}
                            className="p-1.5 text-[#1A1A1A]/60 hover:text-[#C5A059] hover:bg-[#F9F8F6] rounded-lg transition-colors"
                            title="Get Route"
                          >
                            <Navigation className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onSelectPlace(place)}
                            className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] rounded-xl transition-colors"
                          >
                            View
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-[#1A1A1A]/10 text-[#1A1A1A]/60 space-y-3">
              <Search className="w-8 h-8 text-[#1A1A1A]/30 mx-auto" />
              <h3 className="text-base font-bold text-[#1A1A1A] font-serif">No archives found</h3>
              <p className="text-xs max-w-sm mx-auto font-sans">
                Try loosening your filters, increasing the distance radius, or exploring another quarter.
              </p>
              <button
                onClick={clearAllFilters}
                className="mt-2 px-4 py-2 bg-[#1A1A1A] text-white rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {sorted.length > 0 && (
            <div className="flex items-center justify-center gap-2 pt-6 font-serif">
              <button className="p-2 rounded-xl bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#F9F8F6]">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-xl bg-[#1A1A1A] text-[#C5A059] font-bold text-xs">
                1
              </button>
              <button className="w-9 h-9 rounded-xl bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#F9F8F6] font-bold text-xs">
                2
              </button>
              <button className="p-2 rounded-xl bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#F9F8F6]">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
