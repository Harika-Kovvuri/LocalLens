import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Award, 
  Star, 
  Heart, 
  Camera, 
  Edit3, 
  CheckCircle2, 
  Navigation, 
  Sparkles, 
  Share2,
  Calendar,
  X,
  Bookmark
} from 'lucide-react';
import { UserProfile, Place } from '../types';

interface ProfileViewProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  savedPlaces: Place[];
  onSelectPlace: (place: Place) => void;
  onOpenDirections: (place: Place) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  userProfile,
  onUpdateProfile,
  savedPlaces,
  onSelectPlace,
  onOpenDirections
}) => {
  const [activeTab, setActiveTab] = useState<'saved' | 'reviews' | 'badges'>('saved');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [name, setName] = useState(userProfile.name);
  const [bio, setBio] = useState(userProfile.bio);
  const [location, setLocation] = useState(userProfile.location);

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ name, bio, location });
    setIsEditModalOpen(false);
  };

  const badges = [
    { title: 'Trailblazer Level 4', desc: 'Over 140+ verified local recommendations', icon: '🏆', color: 'bg-amber-100 text-amber-900 border-amber-300' },
    { title: 'Espresso Sommelier', desc: 'Reviewed 25+ third-wave specialty roasters', icon: '☕', color: 'bg-orange-100 text-orange-900 border-orange-300' },
    { title: 'Secret Rooftop Seeker', desc: 'Discovered 10 secluded urban terraces', icon: '🌆', color: 'bg-purple-100 text-purple-900 border-purple-300' },
    { title: 'Early Bird Explorer', desc: 'Visited 15 bakeries before 8:00 AM', icon: '🥐', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' }
  ];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Profile Header Banner */}
      <div className="bg-white rounded-3xl border border-[#1A1A1A]/10 shadow-xs overflow-hidden">
        {/* Cover gradient / texture */}
        <div className="h-36 bg-gradient-to-r from-[#1A1A1A] via-[#2A2A2A] to-[#1A1A1A] relative border-b border-[#C5A059]/30">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px]" />
        </div>

        <div className="px-6 sm:px-10 pb-8 relative -mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            
            {/* Avatar & Basic Info */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-5">
              <div className="relative w-28 h-28 rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-[#F9F8F6] shrink-0">
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] font-serif">
                    {userProfile.name}
                  </h1>
                  <span className="p-1 text-[#C5A059]" title="Verified Local Guide">
                    <CheckCircle2 className="w-5 h-5 fill-[#C5A059] text-white" />
                  </span>
                </div>
                <p className="text-xs font-serif text-[#1A1A1A]/60">{userProfile.handle}</p>
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 px-3 py-1 rounded-md w-fit mt-1">
                  <Award className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{userProfile.level}</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="px-4 py-2 bg-[#F9F8F6] hover:bg-[#1A1A1A] hover:text-white border border-[#1A1A1A]/10 text-[#1A1A1A] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Edit Dossier</span>
              </button>
            </div>

          </div>

          {/* Bio & Location */}
          <div className="mt-5 max-w-2xl font-sans">
            <p className="text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed">
              {userProfile.bio}
            </p>
            <div className="flex items-center gap-4 text-xs text-[#1A1A1A]/60 mt-3 font-serif">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                {userProfile.location}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                Patron since March 2023
              </span>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6 pt-6 border-t border-[#1A1A1A]/10 text-center">
            <div className="p-3 bg-[#F9F8F6] rounded-2xl border border-[#1A1A1A]/5">
              <span className="text-lg font-bold text-[#1A1A1A] font-serif block">
                {userProfile.reviewsCount}
              </span>
              <span className="text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest">Critiques</span>
            </div>
            <div className="p-3 bg-[#F9F8F6] rounded-2xl border border-[#1A1A1A]/5">
              <span className="text-lg font-bold text-[#1A1A1A] font-serif block">
                {userProfile.followersCount}
              </span>
              <span className="text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest">Followers</span>
            </div>
            <div className="p-3 bg-[#F9F8F6] rounded-2xl border border-[#1A1A1A]/5">
              <span className="text-lg font-bold text-[#1A1A1A] font-serif block">
                {savedPlaces.length}
              </span>
              <span className="text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest">Saved</span>
            </div>
            <div className="p-3 bg-[#F9F8F6] rounded-2xl border border-[#1A1A1A]/5">
              <span className="text-lg font-bold text-[#1A1A1A] font-serif block">
                {userProfile.photosCount}
              </span>
              <span className="text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest">Photographs</span>
            </div>
            <div className="p-3 bg-[#F9F8F6] rounded-2xl border border-[#1A1A1A]/5 col-span-2 sm:col-span-1">
              <span className="text-lg font-bold text-[#1A1A1A] font-serif block">
                {userProfile.visitedCount}
              </span>
              <span className="text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest">Visited</span>
            </div>
          </div>

        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-2 border-b border-[#1A1A1A]/10 pb-3">
        <button
          onClick={() => setActiveTab('saved')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === 'saved'
              ? 'bg-[#1A1A1A] text-[#C5A059] shadow-xs'
              : 'text-[#1A1A1A]/70 hover:bg-white'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Curated Archives ({savedPlaces.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('badges')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
            activeTab === 'badges'
              ? 'bg-[#1A1A1A] text-[#C5A059] shadow-xs'
              : 'text-[#1A1A1A]/70 hover:bg-white'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Accolades & Milestones</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'saved' && (
        <div className="space-y-4">
          {savedPlaces.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedPlaces.map((place) => (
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
                    <div className="absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-md text-xs font-bold font-serif flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                      <span>{place.rating}</span>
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
                        {place.neighborhood} • {place.distance}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-[#1A1A1A]/10 flex items-center justify-between font-sans">
                      <button
                        onClick={() => onOpenDirections(place)}
                        className="p-1.5 text-[#1A1A1A]/60 hover:text-[#C5A059] hover:bg-[#F9F8F6] rounded-lg transition-colors flex items-center gap-1 text-xs font-semibold"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Itinerary</span>
                      </button>
                      <button
                        onClick={() => onSelectPlace(place)}
                        className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] rounded-xl transition-colors"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#1A1A1A]/10 text-[#1A1A1A]/60">
              <Bookmark className="w-8 h-8 text-[#1A1A1A]/30 mx-auto mb-2" />
              <p className="text-sm font-bold font-serif text-[#1A1A1A]">No saved spots recorded</p>
              <p className="text-xs text-[#1A1A1A]/50 mt-1 font-sans">Bookmark places while exploring the archive to build your private collection.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'badges' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {badges.map((b, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl border border-[#1A1A1A]/10 bg-white shadow-xs flex items-start gap-4"
            >
              <span className="text-3xl p-3 rounded-2xl bg-[#F9F8F6] border border-[#1A1A1A]/10 shadow-xs">{b.icon}</span>
              <div>
                <h4 className="font-bold text-sm font-serif text-[#1A1A1A]">{b.title}</h4>
                <p className="text-xs mt-0.5 text-[#1A1A1A]/70 font-sans">{b.desc}</p>
                <div className="mt-2.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#C5A059]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Conferred & Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F9F8F6] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#1A1A1A]/10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/10">
              <h3 className="text-lg font-bold text-[#1A1A1A] font-serif">Revise Dossier</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-[#1A1A1A]/40 hover:text-[#1A1A1A]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4 font-sans">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70 block mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#1A1A1A]/10 rounded-xl focus:border-[#C5A059] focus:outline-hidden text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70 block mb-1">Editorial Bio</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#1A1A1A]/10 rounded-xl focus:border-[#C5A059] focus:outline-hidden text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70 block mb-1">Home Residency</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#1A1A1A]/10 rounded-xl focus:border-[#C5A059] focus:outline-hidden text-[#1A1A1A]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/60 hover:bg-white rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-white bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] rounded-xl shadow-md transition-colors"
                >
                  Confirm Revisions
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
