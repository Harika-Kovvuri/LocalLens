import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  Search, 
  Bookmark, 
  Bell, 
  User, 
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
  X,
  Layers,
  Map as MapIcon,
  FolderHeart,
  Grid,
  Check
} from 'lucide-react';
import { ActiveTab, Place, UserProfile } from '../types';
import { CITIES_LIST } from '../data/mockData';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit: (query?: string) => void;
  savedPlacesCount: number;
  unreadNotificationsCount: number;
  userProfile: UserProfile;
  places: Place[];
  onSelectPlace: (place: Place) => void;
  onOpenCategory: (categoryId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedCity,
  setSelectedCity,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  savedPlacesCount,
  unreadNotificationsCount,
  userProfile,
  places,
  onSelectPlace,
  onOpenCategory
}) => {
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  // Suggestions for search
  const filteredPlaceSuggestions = places.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  ).slice(0, 4);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setIsSearchFocused(false);
      onSearchSubmit(searchQuery);
    }
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#1A1A1A]/10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Logo & City Selector */}
          <div className="flex items-center gap-4 shrink-0">
            <button 
              id="brand-logo-btn"
              onClick={() => setActiveTab('explore')}
              className="flex items-center gap-3 group text-left focus:outline-hidden"
            >
              <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] flex items-center justify-center text-[#C5A059] shadow-sm group-hover:bg-[#C5A059] group-hover:text-[#1A1A1A] transition-colors duration-200">
                <Compass className="w-5 h-5 animate-spin-slow" />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A1A1A] font-serif flex items-center gap-1.5">
                  Local<span className="italic text-[#C5A059] font-normal">Lens</span>
                </span>
                <span className="block text-[10px] font-bold text-[#1A1A1A]/50 tracking-[0.2em] uppercase -mt-0.5">
                  The Curated City Journal
                </span>
              </div>
            </button>

            {/* City Selector Dropdown */}
            <div className="relative">
              <button 
                id="city-selector-btn"
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A1A1A] bg-white hover:bg-[#1A1A1A]/5 rounded-full border border-[#1A1A1A]/10 transition-colors shadow-2xs"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span className="truncate max-w-[120px] font-medium">{selectedCity}</span>
                <ChevronDown className="w-3 h-3 text-[#1A1A1A]/40" />
              </button>

              {isCityDropdownOpen && (
                <div 
                  id="city-dropdown-menu"
                  className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#1A1A1A]/10 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-4 py-2 border-b border-[#1A1A1A]/10">
                    <p className="text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em]">Select Edition</p>
                  </div>
                  <div className="max-h-64 overflow-y-auto py-1">
                    {CITIES_LIST.map((city) => (
                      <button
                        key={city.id}
                        onClick={() => {
                          setSelectedCity(city.name);
                          setIsCityDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-2.5 text-xs font-medium text-left transition-colors ${
                          selectedCity === city.name 
                            ? 'bg-[#1A1A1A]/5 text-[#1A1A1A] font-bold' 
                            : 'text-[#1A1A1A]/80 hover:bg-[#1A1A1A]/5'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className={`w-3.5 h-3.5 ${selectedCity === city.name ? 'text-[#C5A059]' : 'text-[#1A1A1A]/40'}`} />
                          <span>{city.name}</span>
                        </div>
                        {selectedCity === city.name && <Check className="w-3.5 h-3.5 text-[#C5A059]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Search Bar */}
          <div className="flex-1 max-w-md relative hidden md:block">
            <div className="relative">
              <input
                id="global-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                onKeyDown={handleKeyDown}
                placeholder="Search roasteries, secret bistros, coastal bluffs..."
                className="w-full pl-10 pr-10 py-2.5 bg-white hover:bg-white focus:bg-white text-xs text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 rounded-full border border-[#1A1A1A]/15 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 focus:outline-hidden transition-all shadow-2xs"
              />
              <Search className="w-4 h-4 text-[#1A1A1A]/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  id="clear-search-btn"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40 hover:text-[#1A1A1A] p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Live Search Suggestions Dropdown */}
            {isSearchFocused && (
              <div 
                id="search-autocomplete-dropdown"
                className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-[#1A1A1A]/10 p-3 z-50"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#1A1A1A]/10 mb-2">
                  <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em]">Curated Suggestions</span>
                  <span className="text-[11px] text-[#1A1A1A]/60 font-medium">Press Return to view all</span>
                </div>

                {searchQuery ? (
                  <div className="space-y-1">
                    {filteredPlaceSuggestions.length > 0 ? (
                      filteredPlaceSuggestions.map((place) => (
                        <button
                          key={place.id}
                          onClick={() => {
                            onSelectPlace(place);
                            setIsSearchFocused(false);
                          }}
                          className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-[#1A1A1A]/5 text-left transition-colors group"
                        >
                          <img 
                            src={place.coverPhoto} 
                            alt={place.name} 
                            className="w-10 h-10 rounded-lg object-cover border border-[#1A1A1A]/10" 
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-[#1A1A1A] truncate group-hover:text-[#C5A059] font-serif">{place.name}</p>
                            <p className="text-[11px] text-[#1A1A1A]/60 truncate">{place.categoryName} • {place.neighborhood}</p>
                          </div>
                          <span className="text-xs font-bold text-[#C5A059] shrink-0">★ {place.rating}</span>
                        </button>
                      ))
                    ) : (
                      <p className="text-xs text-[#1A1A1A]/60 py-3 text-center">No exact match. Press Enter to search all tags.</p>
                    )}
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-serif italic text-[#1A1A1A]/70 mb-2">Popular Editorial Themes</p>
                    <div className="flex flex-wrap gap-1.5">
                      {['Specialty Coffee', 'Handmade Pasta', 'Sunset Trails', 'Modern Art', 'Urgent Care'].map((tag) => (
                        <button
                          key={tag}
                          onClick={() => {
                            setSearchQuery(tag);
                            onSearchSubmit(tag);
                            setIsSearchFocused(false);
                          }}
                          className="px-2.5 py-1 text-[11px] bg-[#F9F8F6] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] border border-[#1A1A1A]/10 rounded-lg transition-colors font-medium"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-1.5">
            <button
              id="nav-explore-btn"
              onClick={() => setActiveTab('explore')}
              className={`px-3 py-2 rounded-xl text-xs sm:text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                activeTab === 'explore'
                  ? 'bg-[#1A1A1A] text-white shadow-xs'
                  : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-white'
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${activeTab === 'explore' ? 'text-[#C5A059]' : 'text-[#C5A059]'}`} />
              <span>Explore</span>
            </button>

            <button
              id="nav-map-btn"
              onClick={() => setActiveTab('map')}
              className={`px-3 py-2 rounded-xl text-xs sm:text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                activeTab === 'map'
                  ? 'bg-[#1A1A1A] text-white shadow-xs'
                  : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-white'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Atlas</span>
            </button>

            <button
              id="nav-categories-btn"
              onClick={() => setActiveTab('categories')}
              className={`hidden lg:flex px-3 py-2 rounded-xl text-xs sm:text-xs font-bold tracking-wider uppercase transition-all items-center gap-1.5 ${
                activeTab === 'categories'
                  ? 'bg-[#1A1A1A] text-white shadow-xs'
                  : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-white'
              }`}
            >
              <Grid className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Index</span>
            </button>

            <button
              id="nav-collections-btn"
              onClick={() => setActiveTab('collections')}
              className={`px-3 py-2 rounded-xl text-xs sm:text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 relative ${
                activeTab === 'collections'
                  ? 'bg-[#1A1A1A] text-white shadow-xs'
                  : 'text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-white'
              }`}
            >
              <FolderHeart className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="hidden sm:inline">Saved</span>
              {savedPlacesCount > 0 && (
                <span className="px-1.5 py-0.2 bg-[#C5A059] text-[#1A1A1A] text-[10px] font-bold rounded-full">
                  {savedPlacesCount}
                </span>
              )}
            </button>

            {/* Notifications Icon */}
            <button
              id="nav-notifications-btn"
              onClick={() => setActiveTab('notifications')}
              className={`p-2 rounded-xl text-[#1A1A1A]/70 hover:text-[#1A1A1A] hover:bg-white relative transition-colors ${
                activeTab === 'notifications' ? 'bg-[#1A1A1A] text-white' : ''
              }`}
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#C5A059] rounded-full ring-2 ring-white" />
              )}
            </button>

            {/* User Profile Menu */}
            <div className="relative ml-1">
              <button
                id="user-profile-menu-btn"
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center gap-2 p-0.5 rounded-full hover:ring-2 hover:ring-[#C5A059] transition-all focus:outline-hidden"
              >
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-8 h-8 rounded-full object-cover border border-[#1A1A1A]/20"
                />
              </button>

              {isProfileDropdownOpen && (
                <div 
                  id="profile-dropdown-menu"
                  className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#1A1A1A]/10 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-4 py-2.5 border-b border-[#1A1A1A]/10">
                    <p className="text-xs font-bold text-[#1A1A1A] font-serif">{userProfile.name}</p>
                    <p className="text-[10px] text-[#C5A059] font-bold uppercase tracking-wider">{userProfile.level}</p>
                  </div>
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setActiveTab('profile');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full px-4 py-2 text-xs font-medium text-[#1A1A1A]/80 hover:bg-[#1A1A1A]/5 flex items-center gap-2.5 text-left"
                    >
                      <User className="w-4 h-4 text-[#C5A059]" />
                      <span>Curator Dossier</span>
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('collections');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full px-4 py-2 text-xs font-medium text-[#1A1A1A]/80 hover:bg-[#1A1A1A]/5 flex items-center gap-2.5 text-left"
                    >
                      <Bookmark className="w-4 h-4 text-[#C5A059]" />
                      <span>Saved Places ({savedPlacesCount})</span>
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('settings');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full px-4 py-2 text-xs font-medium text-[#1A1A1A]/80 hover:bg-[#1A1A1A]/5 flex items-center gap-2.5 text-left"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" />
                      <span>Edition Settings</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </nav>
        </div>
      </div>
    </header>
  );
};
