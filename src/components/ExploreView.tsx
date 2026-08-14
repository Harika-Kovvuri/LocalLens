import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Star, 
  ArrowRight, 
  Heart, 
  Navigation, 
  Sparkles, 
  Clock, 
  Flame, 
  Utensils, 
  ShoppingBag, 
  Activity, 
  Trees, 
  Palette, 
  Coffee,
  BookmarkCheck,
  Eye,
  SlidersHorizontal
} from 'lucide-react';
import { Place, CategoryId, ActiveTab } from '../types';
import { CATEGORIES_CONFIG } from '../data/mockData';

interface ExploreViewProps {
  places: Place[];
  selectedCity: string;
  onSelectPlace: (place: Place) => void;
  onOpenCategory: (categoryId: string) => void;
  savedPlaceIds: string[];
  onToggleSavePlace: (placeId: string) => void;
  onSearchSubmit: (query: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenDirections: (place: Place) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  places,
  selectedCity,
  onSelectPlace,
  onOpenCategory,
  savedPlaceIds,
  onToggleSavePlace,
  onSearchSubmit,
  setActiveTab,
  onOpenDirections
}) => {
  const [exploreQuery, setExploreQuery] = useState('');
  const [selectedQuickFilter, setSelectedQuickFilter] = useState('All');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (exploreQuery.trim()) {
      onSearchSubmit(exploreQuery.trim());
    }
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Utensils': return <Utensils className="w-5 h-5" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5" />;
      case 'Activity': return <Activity className="w-5 h-5" />;
      case 'Trees': return <Trees className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'Coffee': return <Coffee className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  const trendingPlaces = places.filter(p => p.isTrending || p.isStaffPick);
  const featuredGem = places.find(p => p.id === 'place-lumina') || places[0];

  return (
    <div className="space-y-12 pb-16">
      
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-[#1A1A1A] shadow-xl min-h-[460px] flex items-center border border-[#1A1A1A]/20">
        {/* Background Image with Editorial Dark Warm Vignette Gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?w=1600&auto=format&fit=crop&q=80"
            alt="City view at dusk"
            className="w-full h-full object-cover object-center opacity-35 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#1A1A1A]/80 to-[#111111]/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#C5A059] text-[11px] font-bold uppercase tracking-[0.25em] mb-6 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Volume IV • {selectedCity} Chronicle</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-serif text-white leading-tight">
            Curated spaces only <br />
            <span className="italic font-normal text-[#C5A059]">
              residents whisper about.
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl mx-auto font-sans font-light leading-relaxed">
            Single-origin roasters, secluded coastal bluffs, candlelit trattorias, and independent design ateliers documented by resident essayists.
          </p>

          {/* Hero Search Box */}
          <form onSubmit={handleHeroSearch} className="mt-8 max-w-2xl mx-auto">
            <div className="bg-[#F9F8F6] p-2 rounded-2xl sm:rounded-full shadow-2xl border border-white/40 flex flex-col sm:flex-row items-center gap-2">
              <div className="flex items-center gap-3 px-4 py-2.5 flex-1 w-full text-left">
                <Search className="w-5 h-5 text-[#C5A059] shrink-0" />
                <input
                  type="text"
                  value={exploreQuery}
                  onChange={(e) => setExploreQuery(e.target.value)}
                  placeholder="Search 'specialty pour-over', 'sunset terrace', 'handmade tagliatelle'..."
                  className="w-full bg-transparent text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 text-xs sm:text-sm font-medium focus:outline-hidden"
                />
              </div>

              <div className="h-6 w-px bg-[#1A1A1A]/15 hidden sm:block" />

              <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#1A1A1A]/70 w-full sm:w-auto justify-between sm:justify-start">
                <div className="flex items-center gap-1.5 text-[#1A1A1A] font-serif italic">
                  <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span className="truncate max-w-[130px] font-sans not-italic font-semibold">{selectedCity}</span>
                </div>

                <button
                  type="submit"
                  id="hero-search-submit-btn"
                  className="px-6 py-3 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider rounded-xl sm:rounded-full shadow-md transition-all shrink-0"
                >
                  Discover
                </button>
              </div>
            </div>
          </form>

          {/* Quick Filter Tags */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-white/80">
            <span className="text-[#C5A059] text-[10px] uppercase font-bold tracking-widest">Featured Themes:</span>
            {['Pour-Over Roasters', 'Sunset Lookouts', 'Handmade Pasta', 'Quiet Workspaces', '24/7 Urgent Care'].map((tag) => (
              <button
                key={tag}
                onClick={() => onSearchSubmit(tag)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-medium transition-colors backdrop-blur-xs"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Explore by Category Section */}
      <section id="categories-grid-section">
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#1A1A1A]/10">
          <div>
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em] block">Directory</span>
            <h2 className="text-2xl font-bold text-[#1A1A1A] tracking-tight font-serif">
              Curated Chapters
            </h2>
            <p className="text-xs text-[#1A1A1A]/60 mt-0.5">
              Browse verified entries categorized by local aesthetic and purpose
            </p>
          </div>
          <button
            onClick={() => setActiveTab('categories')}
            className="text-xs font-bold text-[#1A1A1A] hover:text-[#C5A059] uppercase tracking-wider flex items-center gap-1.5 group"
          >
            <span>Complete Index ({CATEGORIES_CONFIG.length})</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES_CONFIG.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onOpenCategory(cat.id)}
              className="group flex flex-col p-4 rounded-2xl bg-white hover:bg-[#F9F8F6] border border-[#1A1A1A]/10 hover:border-[#C5A059] shadow-xs hover:shadow-md transition-all text-left relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-105 bg-[#F9F8F6] text-[#1A1A1A] border border-[#1A1A1A]/10 group-hover:bg-[#1A1A1A] group-hover:text-[#C5A059]">
                {getCategoryIcon(cat.iconName)}
              </div>
              <h3 className="text-sm font-bold text-[#1A1A1A] font-serif group-hover:text-[#C5A059] transition-colors">
                {cat.name}
              </h3>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/50 mt-1">
                {cat.count} Entries
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Trending Right Now (Horizontal Grid / Cards) */}
      <section id="trending-places-section">
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#1A1A1A]/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#1A1A1A] text-[#C5A059]">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em] block">The Shortlist</span>
              <h2 className="text-2xl font-bold text-[#1A1A1A] tracking-tight font-serif">
                Essential Destinations
              </h2>
              <p className="text-xs text-[#1A1A1A]/60 mt-0.5">
                Most bookmarked and revered by local essayists and neighborhood regulars
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('map')}
            className="text-xs font-bold text-[#1A1A1A] hover:text-[#C5A059] uppercase tracking-wider flex items-center gap-1.5 group"
          >
            <span>Atlas View</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingPlaces.map((place) => {
            const isSaved = savedPlaceIds.includes(place.id);
            return (
              <div
                key={place.id}
                className="group bg-white rounded-2xl border border-[#1A1A1A]/10 hover:border-[#C5A059] shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Photo & Badges */}
                <div className="relative aspect-16/10 overflow-hidden bg-[#F9F8F6]">
                  <img
                    src={place.coverPhoto}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent opacity-80" />

                  {/* Bookmark Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSavePlace(place.id);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
                      isSaved
                        ? 'bg-[#C5A059] text-[#1A1A1A] shadow-md'
                        : 'bg-white/90 hover:bg-white text-[#1A1A1A]'
                    }`}
                    aria-label="Save Place"
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>

                  {/* Top Badge */}
                  {place.badgeText && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1A1A1A]/90 backdrop-blur-md text-[#C5A059] text-[10px] font-bold tracking-[0.15em] uppercase border border-[#C5A059]/30 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#C5A059]" />
                      <span>{place.badgeText}</span>
                    </div>
                  )}

                  {/* Rating Pill on Image */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[#1A1A1A] text-xs font-bold font-serif shadow-xs">
                    <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                    <span>{place.rating}</span>
                    <span className="text-[#1A1A1A]/50 font-normal font-sans text-[11px]">({place.reviewCount})</span>
                  </div>

                  <div className="absolute bottom-3 right-3 text-white text-xs font-semibold drop-shadow-sm font-mono text-[11px]">
                    {place.priceLevel} • {place.distance}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#1A1A1A]/60 mb-1">
                      <span className="font-bold text-[10px] tracking-wider uppercase text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-md">
                        {place.categoryName}
                      </span>
                      <span className="flex items-center gap-1 text-[#1A1A1A]/60 font-medium text-xs">
                        <MapPin className="w-3 h-3 text-[#C5A059]" />
                        {place.neighborhood}
                      </span>
                    </div>

                    <h3 
                      onClick={() => onSelectPlace(place)}
                      className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors cursor-pointer mt-1.5 font-serif"
                    >
                      {place.name}
                    </h3>

                    <p className="text-xs text-[#1A1A1A]/70 line-clamp-2 mt-1.5 leading-relaxed font-sans">
                      {place.tagline}
                    </p>

                    {/* Tags preview */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {place.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[10px] font-medium bg-[#F9F8F6] text-[#1A1A1A]/70 border border-[#1A1A1A]/10 px-2 py-0.5 rounded-md">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-4 mt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between gap-2">
                    <div className="text-xs text-emerald-800 font-medium flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                      <span>{place.isOpen ? 'Open Now' : 'Closed'}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOpenDirections(place)}
                        className="p-2 text-[#1A1A1A]/60 hover:text-[#C5A059] hover:bg-[#F9F8F6] rounded-xl transition-colors"
                        title="Get Directions"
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
          })}
        </div>
      </section>

      {/* Featured Spotlight: LocalLens Guide Pick */}
      <section className="bg-[#1A1A1A] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden border border-[#C5A059]/30">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Editor's Spotlight Selection</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold font-serif leading-tight">
              {featuredGem.name}
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl font-serif italic">
              "{featuredGem.description}"
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-white/70 pt-2">
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                <strong className="text-white text-sm font-serif">{featuredGem.rating}</strong> ({featuredGem.reviewCount} reviews)
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-[#C5A059]" />
                {featuredGem.address}
              </span>
              <span>•</span>
              <span>{featuredGem.hoursToday}</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <button
                onClick={() => onSelectPlace(featuredGem)}
                className="px-6 py-3 bg-[#C5A059] text-[#1A1A1A] hover:bg-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-transform hover:scale-105"
              >
                Inspect Full Chronicle
              </button>
              <button
                onClick={() => onOpenDirections(featuredGem)}
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl backdrop-blur-md border border-white/20 transition-colors flex items-center gap-2"
              >
                <Navigation className="w-4 h-4 text-[#C5A059]" />
                <span>Get Route</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C5A059]/40 aspect-4/3">
              <img
                src={featuredGem.photos[0]}
                alt={featuredGem.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-[#1A1A1A]/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-serif italic text-white border border-white/10">
                📍 {featuredGem.neighborhood}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Neighborhood Guides */}
      <section>
        <div className="mb-6 pb-2 border-b border-[#1A1A1A]/10">
          <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em] block">Field Notes</span>
          <h2 className="text-2xl font-bold text-[#1A1A1A] tracking-tight font-serif">
            Curated Itineraries
          </h2>
          <p className="text-xs text-[#1A1A1A]/60 mt-0.5">
            Half-day walking essays mapped out by local resident curators
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'The Third-Wave Espresso Crawl',
              stops: '4 roasteries • 1.2 miles walking',
              image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&auto=format&fit=crop&q=80',
              badge: 'Coffee Essay',
              tag: 'Specialty Coffee'
            },
            {
              title: 'Presidio Coastal Bluffs & Sunset Steps',
              stops: '3 viewpoints • 2.5 miles trail',
              image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80',
              badge: 'Scenic Trail',
              tag: 'Outdoors'
            },
            {
              title: 'Hidden Courtyard Pastas & Natural Wines',
              stops: '3 trattorias • North Beach',
              image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop&q=80',
              badge: 'Gastronomy',
              tag: 'Italian Dining'
            }
          ].map((guide, idx) => (
            <div
              key={idx}
              onClick={() => onSearchSubmit(guide.tag)}
              className="group cursor-pointer rounded-2xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] overflow-hidden shadow-xs hover:shadow-xl transition-all"
            >
              <div className="relative aspect-16/9 overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#1A1A1A]/90 backdrop-blur-md text-[#C5A059] text-[10px] font-bold uppercase tracking-wider border border-[#C5A059]/30">
                  {guide.badge}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors font-serif text-base">
                  {guide.title}
                </h3>
                <p className="text-xs text-[#1A1A1A]/60 mt-1">
                  {guide.stops}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
