import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  MapPin, 
  Star, 
  Clock, 
  Phone, 
  Globe, 
  Navigation, 
  Wifi, 
  Check, 
  Copy, 
  Camera, 
  Sparkles, 
  ThumbsUp, 
  ChevronRight, 
  X, 
  Plus, 
  FolderPlus,
  Compass,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { Place, Review, Collection } from '../types';

interface PlaceDetailModalProps {
  place: Place;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (placeId: string) => void;
  onOpenDirections: (place: Place) => void;
  onOpenWriteReview: (place: Place) => void;
  collections: Collection[];
  onAddToCollection: (collectionId: string, placeId: string) => void;
  onHelpfulVote: (placeId: string, reviewId: string) => void;
}

export const PlaceDetailModal: React.FC<PlaceDetailModalProps> = ({
  place,
  onClose,
  isSaved,
  onToggleSave,
  onOpenDirections,
  onOpenWriteReview,
  collections,
  onAddToCollection,
  onHelpfulVote
}) => {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isShareCopied, setIsShareCopied] = useState(false);
  const [isCollectionDropdownOpen, setIsCollectionDropdownOpen] = useState(false);
  const [selectedReviewFilter, setSelectedReviewFilter] = useState<'all' | 'photos' | '5stars'>('all');
  const [votedReviewIds, setVotedReviewIds] = useState<string[]>([]);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText?.(place.address);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${place.name} on LocalLens`,
        text: `Check out ${place.name} in ${place.neighborhood}: ${place.tagline}`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText?.(window.location.href);
      setIsShareCopied(true);
      setTimeout(() => setIsShareCopied(false), 2000);
    }
  };

  const filteredReviews = place.reviews.filter(r => {
    if (selectedReviewFilter === 'photos') return r.photos && r.photos.length > 0;
    if (selectedReviewFilter === '5stars') return r.rating === 5;
    return true;
  });

  const totalReviewsCount = place.reviewCount;
  const ratingBreakdown = place.ratingBreakdown;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A1A1A]/80 backdrop-blur-sm flex justify-center p-0 sm:p-4 md:p-6 animate-in fade-in duration-200">
      
      {/* Container Card */}
      <div className="bg-[#F9F8F6] w-full max-w-5xl rounded-none sm:rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col min-h-screen sm:min-h-0 border border-[#1A1A1A]/10">
        
        {/* Top Sticky Action Bar */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5 border-b border-[#1A1A1A]/10 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] hover:text-[#C5A059] bg-[#F9F8F6] hover:bg-[#F4F3F0] px-3.5 py-2 rounded-xl border border-[#1A1A1A]/10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C5A059]" />
            <span>Atlas Index</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Share Button */}
            <button
              onClick={handleShare}
              className="p-2 sm:px-3 sm:py-2 text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A]/80 hover:bg-[#F9F8F6] rounded-xl border border-[#1A1A1A]/10 transition-colors flex items-center gap-1.5"
              title="Share Place"
            >
              <Share2 className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="hidden sm:inline">{isShareCopied ? 'Copied!' : 'Share'}</span>
            </button>

            {/* Save to Collection Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCollectionDropdownOpen(!isCollectionDropdownOpen)}
                className="p-2 sm:px-3 sm:py-2 text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A]/80 hover:bg-[#F9F8F6] rounded-xl border border-[#1A1A1A]/10 transition-colors flex items-center gap-1.5"
              >
                <FolderPlus className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="hidden sm:inline">Add to List</span>
              </button>

              {isCollectionDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#1A1A1A]/10 py-2 z-50">
                  <div className="px-4 py-2 border-b border-[#1A1A1A]/10">
                    <p className="text-xs font-serif font-bold text-[#1A1A1A]">Curated Collections</p>
                  </div>
                  <div className="py-1">
                    {collections.map(col => {
                      const alreadyInCol = col.placeIds.includes(place.id);
                      return (
                        <button
                          key={col.id}
                          onClick={() => {
                            onAddToCollection(col.id, place.id);
                            setIsCollectionDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2.5 text-xs text-left hover:bg-[#F9F8F6] flex items-center justify-between text-[#1A1A1A]/80"
                        >
                          <span className="font-medium truncate">{col.name}</span>
                          {alreadyInCol ? (
                            <Check className="w-4 h-4 text-[#C5A059] shrink-0" />
                          ) : (
                            <Plus className="w-3.5 h-3.5 text-[#1A1A1A]/30 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Favorite / Bookmark */}
            <button
              onClick={() => onToggleSave(place.id)}
              className={`p-2 sm:px-4 sm:py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                isSaved
                  ? 'bg-[#C5A059] text-[#1A1A1A] shadow-md'
                  : 'bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">{isSaved ? 'Bookmarked' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-4 sm:p-8 space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
          
          {/* 5-Photo Bento Gallery */}
          <section className="relative rounded-2xl overflow-hidden shadow-sm border border-[#1A1A1A]/10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 aspect-16/10 sm:aspect-21/9 max-h-[440px]">
              {/* Hero Main Photo */}
              <div 
                onClick={() => setActiveLightboxIndex(0)}
                className="md:col-span-2 relative cursor-pointer group overflow-hidden bg-[#1A1A1A]/5"
              >
                <img
                  src={place.photos[0] || place.coverPhoto}
                  alt={place.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Top and Bottom Right Columns */}
              <div className="hidden md:grid grid-cols-2 col-span-2 gap-2">
                {place.photos.slice(1, 5).map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveLightboxIndex(idx + 1)}
                    className="relative cursor-pointer group overflow-hidden bg-[#1A1A1A]/5"
                  >
                    <img
                      src={img}
                      alt={`${place.name} ${idx + 2}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                  </div>
                ))}
              </div>
            </div>

            {/* Show All Photos Button */}
            <button
              onClick={() => setActiveLightboxIndex(0)}
              className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-xl shadow-lg border border-[#1A1A1A]/10 flex items-center gap-2 transition-all hover:scale-105"
            >
              <Camera className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Full Portfolio ({place.photos.length})</span>
            </button>
          </section>

          {/* Place Header Info & Action Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Main Details Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 px-3 py-1 rounded-md">
                    {place.categoryName}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70 bg-white border border-[#1A1A1A]/10 px-3 py-1 rounded-md">
                    {place.cuisineOrType}
                  </span>
                  {place.badgeText && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-900 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#C5A059]" />
                      {place.badgeText}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl font-bold text-[#1A1A1A] font-serif tracking-tight">
                  {place.name}
                </h1>

                <p className="text-sm sm:text-base text-[#1A1A1A]/70 mt-1.5 font-light leading-relaxed font-sans">
                  {place.tagline}
                </p>

                {/* Rating & Fast Stats */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1A1A1A]/80 mt-3 pt-3 border-t border-[#1A1A1A]/10 font-sans">
                  <div className="flex items-center gap-1.5 bg-white border border-[#1A1A1A]/10 px-2.5 py-1 rounded-lg text-[#1A1A1A]">
                    <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                    <span className="text-sm font-bold font-serif">{place.rating}</span>
                    <span className="text-[#1A1A1A]/50 font-normal">({place.reviewCount} reviews)</span>
                  </div>

                  <span>•</span>
                  <span>{place.priceLevel} ({place.priceLevel === '$$' ? 'Moderate' : place.priceLevel === '$$$' ? 'Upscale' : 'Budget Friendly'})</span>
                  <span>•</span>
                  <span>{place.distance} away</span>
                  <span>•</span>
                  <span className="text-emerald-800 font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                    {place.isOpen ? 'Open Now' : 'Closed'}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2 bg-white p-5 rounded-2xl border border-[#1A1A1A]/10 shadow-xs">
                <h3 className="text-sm font-bold text-[#1A1A1A] font-serif uppercase tracking-wider text-[11px]">
                  Editorial Overview
                </h3>
                <p className="text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed font-sans">
                  {place.description}
                </p>
              </div>

              {/* Amenities & Highlights Chips */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#1A1A1A] font-serif uppercase tracking-wider text-[11px]">
                  Amenities & Privileges
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {place.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#1A1A1A]/10 text-xs font-medium text-[#1A1A1A]/80 shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                      <span className="truncate">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags Cloud */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest">
                  Key Archives
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {place.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 text-[11px] font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Action Sidebar & Location Details */}
            <div className="lg:col-span-5 space-y-5">
              
              {/* Quick Actions Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-4 shadow-xs">
                <button
                  onClick={() => onOpenDirections(place)}
                  className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white font-bold text-xs uppercase tracking-[0.15em] rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Navigation className="w-4 h-4 text-[#C5A059]" />
                  <span>Obtain Itinerary Route</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${place.phone}`}
                    className="py-2.5 px-3 bg-[#F9F8F6] hover:bg-[#1A1A1A] hover:text-white border border-[#1A1A1A]/10 rounded-xl text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] text-center flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Inquire</span>
                  </a>
                  <a
                    href={place.website}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 px-3 bg-[#F9F8F6] hover:bg-[#1A1A1A] hover:text-white border border-[#1A1A1A]/10 rounded-xl text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] text-center flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Website</span>
                  </a>
                </div>
              </div>

              {/* Location & Address Box */}
              <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-3 shadow-xs">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#1A1A1A] font-serif">{place.neighborhood}</p>
                      <p className="text-xs text-[#1A1A1A]/60 mt-0.5">{place.address}, {place.city}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyAddress}
                    className="p-1.5 hover:bg-[#F9F8F6] text-[#1A1A1A]/60 hover:text-[#1A1A1A] rounded-lg transition-colors shrink-0"
                    title="Copy Address"
                  >
                    {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Simulated Mini Map Preview */}
                <div 
                  onClick={() => onOpenDirections(place)}
                  className="relative h-28 rounded-xl overflow-hidden border border-[#1A1A1A]/10 cursor-pointer group bg-[#F4F3F0]"
                >
                  <svg className="w-full h-full" viewBox="0 0 400 150">
                    <rect width="400" height="150" fill="#F9F8F6" />
                    <path d="M 0 40 Q 200 80 400 60" stroke="#D3A252" strokeWidth="4" fill="none" opacity="0.6" />
                    <path d="M 120 0 L 150 150" stroke="#D9D5CC" strokeWidth="3" fill="none" />
                    <path d="M 280 0 L 260 150" stroke="#D9D5CC" strokeWidth="3" fill="none" />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 bg-[#1A1A1A] text-[#C5A059] rounded-xl shadow-lg border border-[#C5A059]/40">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-[#1A1A1A]/90 backdrop-blur-xs text-[#C5A059] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm">
                    Interactive Path
                  </div>
                </div>
              </div>

              {/* Hours Breakdown */}
              <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-3 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1A1A1A] font-serif uppercase tracking-wider text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Hours of Operation</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  {place.allHours.map((h, i) => (
                    <div key={i} className="flex items-center justify-between text-[#1A1A1A]/70 py-1 border-b border-[#1A1A1A]/10 last:border-0 font-sans">
                      <span className="font-medium">{h.day}</span>
                      <span className="font-semibold text-[#1A1A1A]">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Reviews & Ratings Section */}
          <section id="reviews-section" className="pt-8 border-t border-[#1A1A1A]/10 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A1A] font-serif">
                  Resident Critiques & Annotations
                </h2>
                <p className="text-xs text-[#1A1A1A]/60 mt-0.5 font-sans">
                  Authenticated appraisals from local connoisseurs & patrons
                </p>
              </div>

              <button
                onClick={() => onOpenWriteReview(place)}
                className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-md flex items-center gap-2 self-start sm:self-auto"
              >
                <Star className="w-3.5 h-3.5 text-[#C5A059] fill-[#C5A059]" />
                <span>Submit Appraisal</span>
              </button>
            </div>

            {/* Score Breakdown Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 rounded-2xl bg-white border border-[#1A1A1A]/10 shadow-xs">
              
              {/* Overall Score */}
              <div className="md:col-span-4 text-center md:text-left flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#1A1A1A]/10 pb-4 md:pb-0 md:pr-6">
                <span className="text-5xl font-bold text-[#1A1A1A] font-serif">
                  {place.rating}
                </span>
                <div className="flex items-center justify-center md:justify-start gap-1 text-[#C5A059] my-1.5">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-[#1A1A1A]/60 font-medium font-sans">
                  Based on {place.reviewCount} verified critiques
                </p>
              </div>

              {/* Star Distribution Bars */}
              <div className="md:col-span-5 space-y-1.5 justify-center flex flex-col font-sans">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = ratingBreakdown[star as keyof typeof ratingBreakdown] || 0;
                  const pct = Math.round((count / totalReviewsCount) * 100);
                  return (
                    <div key={star} className="flex items-center gap-2 text-xs">
                      <span className="w-6 text-[#1A1A1A]/70 font-medium">{star}★</span>
                      <div className="flex-1 h-1.5 bg-[#F4F3F0] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#C5A059] rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-10 text-[#1A1A1A]/40 text-right font-serif">{count}</span>
                    </div>
                  );
                })}
              </div>

              {/* Subscores */}
              <div className="md:col-span-3 space-y-2 text-xs flex flex-col justify-center border-t md:border-t-0 md:border-l border-[#1A1A1A]/10 pt-4 md:pt-0 md:pl-6 font-sans">
                <div className="flex justify-between">
                  <span className="text-[#1A1A1A]/60">Atmosphere</span>
                  <span className="font-bold text-[#1A1A1A] font-serif">{place.subScores.atmosphere}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1A1A1A]/60">Service</span>
                  <span className="font-bold text-[#1A1A1A] font-serif">{place.subScores.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1A1A1A]/60">Value</span>
                  <span className="font-bold text-[#1A1A1A] font-serif">{place.subScores.value}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1A1A1A]/60">Quality</span>
                  <span className="font-bold text-[#1A1A1A] font-serif">{place.subScores.quality}</span>
                </div>
              </div>

            </div>

            {/* Review Filter Tabs */}
            <div className="flex items-center gap-2 border-b border-[#1A1A1A]/10 pb-2">
              <button
                onClick={() => setSelectedReviewFilter('all')}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
                  selectedReviewFilter === 'all'
                    ? 'bg-[#1A1A1A] text-white'
                    : 'text-[#1A1A1A]/60 hover:bg-[#F9F8F6]'
                }`}
              >
                All Critiques ({place.reviews.length})
              </button>
              <button
                onClick={() => setSelectedReviewFilter('photos')}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
                  selectedReviewFilter === 'photos'
                    ? 'bg-[#1A1A1A] text-white'
                    : 'text-[#1A1A1A]/60 hover:bg-[#F9F8F6]'
                }`}
              >
                With Photography
              </button>
              <button
                onClick={() => setSelectedReviewFilter('5stars')}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
                  selectedReviewFilter === '5stars'
                    ? 'bg-[#1A1A1A] text-white'
                    : 'text-[#1A1A1A]/60 hover:bg-[#F9F8F6]'
                }`}
              >
                5-Star Only
              </button>
            </div>

            {/* Reviews Feed List */}
            <div className="space-y-4">
              {filteredReviews.map((rev) => {
                const hasVoted = votedReviewIds.includes(rev.id);
                return (
                  <div
                    key={rev.id}
                    className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 shadow-xs space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={rev.authorAvatar}
                          alt={rev.authorName}
                          className="w-10 h-10 rounded-full object-cover border border-[#1A1A1A]/10"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-bold text-[#1A1A1A] font-serif">{rev.authorName}</h4>
                            {rev.authorBadge && (
                              <span className="text-[9px] font-bold text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-md border border-[#C5A059]/30 uppercase tracking-widest">
                                {rev.authorBadge}
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-[#1A1A1A]/40 uppercase tracking-wider">{rev.date}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5 text-[#C5A059]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>

                    {rev.title && (
                      <h5 className="text-sm font-bold text-[#1A1A1A] font-serif">
                        "{rev.title}"
                      </h5>
                    )}

                    <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
                      {rev.content}
                    </p>

                    {/* Review Photos */}
                    {rev.photos && rev.photos.length > 0 && (
                      <div className="flex gap-2 pt-1">
                        {rev.photos.map((p, idx) => (
                          <img
                            key={idx}
                            src={p}
                            alt="Review photo"
                            onClick={() => setActiveLightboxIndex(0)}
                            className="w-20 h-20 rounded-xl object-cover cursor-pointer hover:opacity-90 transition-opacity border border-[#1A1A1A]/10"
                          />
                        ))}
                      </div>
                    )}

                    {/* Helpful Vote Button */}
                    <div className="pt-2 border-t border-[#1A1A1A]/10 flex items-center justify-between text-xs text-[#1A1A1A]/50 font-sans">
                      <span>Visited {rev.visitedDate || 'recently'}</span>
                      <button
                        onClick={() => {
                          if (!hasVoted) {
                            setVotedReviewIds(prev => [...prev, rev.id]);
                            onHelpfulVote(place.id, rev.id);
                          }
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                          hasVoted
                            ? 'bg-[#C5A059]/20 text-[#1A1A1A] font-bold'
                            : 'hover:bg-[#F9F8F6] text-[#1A1A1A]/70'
                        }`}
                      >
                        <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted ? 'fill-[#C5A059] text-[#C5A059]' : ''}`} />
                        <span>Helpful ({rev.helpfulCount + (hasVoted ? 1 : 0)})</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </section>

        </div>

      </div>

      {/* Fullscreen Photo Lightbox Modal */}
      {activeLightboxIndex !== null && (
        <div className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-6 right-6 p-3 text-white/80 hover:text-white bg-white/10 rounded-full backdrop-blur-md"
          >
            <X className="w-6 h-6" />
          </button>

          <img
            src={place.photos[activeLightboxIndex] || place.coverPhoto}
            alt={place.name}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
          />

          <div className="absolute bottom-6 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-serif">
            <span>{activeLightboxIndex + 1} of {place.photos.length}</span>
            <span>•</span>
            <span>{place.name}</span>
          </div>
        </div>
      )}

    </div>
  );
};
