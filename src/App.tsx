import React, { useState } from 'react';
import { 
  ActiveTab, 
  Place, 
  Collection, 
  NotificationItem, 
  UserProfile 
} from './types';
import { 
  PLACES_DATA, 
  INITIAL_COLLECTIONS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_USER_PROFILE,
  CATEGORIES_CONFIG
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { ExploreView } from './components/ExploreView';
import { MapView } from './components/MapView';
import { CategoryDetailView } from './components/CategoryDetailView';
import { SearchResultsView } from './components/SearchResultsView';
import { CollectionsView } from './components/CollectionsView';
import { ProfileView } from './components/ProfileView';
import { NotificationsView } from './components/NotificationsView';
import { SettingsView } from './components/SettingsView';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { DirectionsModal } from './components/DirectionsModal';
import { WriteReviewModal } from './components/WriteReviewModal';
import { CheckCircle2, Sparkles, MapPin, ArrowRight } from 'lucide-react';

export default function App() {
  const [places, setPlaces] = useState<Place[]>(PLACES_DATA);
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>([
    'place-lumina',
    'place-osteria',
    'place-coastal-trail',
    'place-vintage-books'
  ]);
  const [collections, setCollections] = useState<Collection[]>(INITIAL_COLLECTIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [selectedCity, setSelectedCity] = useState('San Francisco, CA');
  const [activeTab, setActiveTab] = useState<ActiveTab>('explore');
  
  // Drill-down and Search states
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('cafes');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals & Overlays
  const [selectedPlaceForDetail, setSelectedPlaceForDetail] = useState<Place | null>(null);
  const [selectedPlaceForDirections, setSelectedPlaceForDirections] = useState<Place | null>(null);
  const [selectedPlaceForReview, setSelectedPlaceForReview] = useState<Place | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleToggleSavePlace = (placeId: string) => {
    setSavedPlaceIds(prev => {
      const isSaved = prev.includes(placeId);
      const updated = isSaved ? prev.filter(id => id !== placeId) : [...prev, placeId];
      showToast(isSaved ? 'Removed from saved places' : 'Saved to your favorites!');
      return updated;
    });
  };

  const handleOpenCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setActiveTab('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (query?: string) => {
    if (query !== undefined) setSearchQuery(query);
    setActiveTab('search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateCollection = (name: string, description: string, isPrivate: boolean) => {
    const newCollection: Collection = {
      id: `col-${Date.now()}`,
      name,
      description: description || 'Personal curated list',
      coverPhoto: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80',
      placeIds: [],
      isPrivate,
      updatedAt: 'Just now',
      category: 'Custom'
    };
    setCollections(prev => [newCollection, ...prev]);
    showToast(`Collection "${name}" created successfully!`);
  };

  const handleAddToCollection = (collectionId: string, placeId: string) => {
    setCollections(prev => prev.map(c => {
      if (c.id === collectionId) {
        const placeIds = c.placeIds.includes(placeId) 
          ? c.placeIds.filter(id => id !== placeId) 
          : [...c.placeIds, placeId];
        return { ...c, placeIds, updatedAt: 'Just now' };
      }
      return c;
    }));
    showToast('Updated collection list!');
  };

  const handleRemoveFromCollection = (collectionId: string, placeId: string) => {
    setCollections(prev => prev.map(c => {
      if (c.id === collectionId) {
        return { ...c, placeIds: c.placeIds.filter(id => id !== placeId) };
      }
      return c;
    }));
    showToast('Removed place from collection');
  };

  const handleMarkAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    showToast('All notifications marked as read');
  };

  const handleSelectPlaceById = (placeId: string) => {
    const found = places.find(p => p.id === placeId);
    if (found) {
      setSelectedPlaceForDetail(found);
    }
  };

  const handleHelpfulVote = (placeId: string, reviewId: string) => {
    setPlaces(prev => prev.map(p => {
      if (p.id === placeId) {
        const updatedReviews = p.reviews.map(r => {
          if (r.id === reviewId) {
            return { ...r, helpfulCount: r.helpfulCount + 1 };
          }
          return r;
        });
        return { ...p, reviews: updatedReviews };
      }
      return p;
    }));
    showToast('Thank you! Helpful vote recorded.');
  };

  const handleSubmitReview = (placeId: string, review: any) => {
    setPlaces(prev => prev.map(p => {
      if (p.id === placeId) {
        const newReviews = [review, ...p.reviews];
        const newCount = p.reviewCount + 1;
        // Recalculate average rating
        const newRating = parseFloat(((p.rating * p.reviewCount + review.rating) / newCount).toFixed(1));
        return {
          ...p,
          reviews: newReviews,
          reviewCount: newCount,
          rating: newRating
        };
      }
      return p;
    }));

    // Add activity notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'review',
      title: 'Review Published Successfully',
      message: `Your verified review for ${places.find(p => p.id === placeId)?.name} is now live!`,
      time: 'Just now',
      timeGroup: 'Today',
      isRead: false,
      linkPlaceId: placeId
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Update user stats
    setUserProfile(prev => ({
      ...prev,
      reviewsCount: prev.reviewsCount + 1
    }));

    showToast('🎉 Review posted! You earned +25 Explorer XP!');
  };

  const savedPlacesList = places.filter(p => savedPlaceIds.includes(p.id));
  const unreadNotificationsCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#C5A059] selection:text-[#1A1A1A]">
      
      {/* Top Main Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        savedPlacesCount={savedPlaceIds.length}
        unreadNotificationsCount={unreadNotificationsCount}
        userProfile={userProfile}
        places={places}
        onSelectPlace={(place) => setSelectedPlaceForDetail(place)}
        onOpenCategory={handleOpenCategory}
      />

      {/* Main Container Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {activeTab === 'explore' && (
          <ExploreView
            places={places}
            selectedCity={selectedCity}
            onSelectPlace={(place) => setSelectedPlaceForDetail(place)}
            onOpenCategory={handleOpenCategory}
            savedPlaceIds={savedPlaceIds}
            onToggleSavePlace={handleToggleSavePlace}
            onSearchSubmit={handleSearchSubmit}
            setActiveTab={setActiveTab}
            onOpenDirections={(place) => setSelectedPlaceForDirections(place)}
          />
        )}

        {activeTab === 'map' && (
          <MapView
            places={places}
            selectedCity={selectedCity}
            onSelectPlace={(place) => setSelectedPlaceForDetail(place)}
            savedPlaceIds={savedPlaceIds}
            onToggleSavePlace={handleToggleSavePlace}
            onOpenDirections={(place) => setSelectedPlaceForDirections(place)}
          />
        )}

        {activeTab === 'categories' && (
          <CategoryDetailView
            categoryId={selectedCategoryId}
            places={places}
            selectedCity={selectedCity}
            onBack={() => setActiveTab('explore')}
            onSelectPlace={(place) => setSelectedPlaceForDetail(place)}
            savedPlaceIds={savedPlaceIds}
            onToggleSavePlace={handleToggleSavePlace}
            onOpenDirections={(place) => setSelectedPlaceForDirections(place)}
          />
        )}

        {activeTab === 'search' && (
          <SearchResultsView
            places={places}
            searchQuery={searchQuery}
            selectedCity={selectedCity}
            onSelectPlace={(place) => setSelectedPlaceForDetail(place)}
            savedPlaceIds={savedPlaceIds}
            onToggleSavePlace={handleToggleSavePlace}
            onOpenDirections={(place) => setSelectedPlaceForDirections(place)}
            onBackToExplore={() => setActiveTab('explore')}
          />
        )}

        {activeTab === 'collections' && (
          <CollectionsView
            collections={collections}
            places={places}
            onSelectPlace={(place) => setSelectedPlaceForDetail(place)}
            onToggleSavePlace={handleToggleSavePlace}
            onCreateCollection={handleCreateCollection}
            onRemoveFromCollection={handleRemoveFromCollection}
            onOpenDirections={(place) => setSelectedPlaceForDirections(place)}
            onViewOnMap={() => setActiveTab('map')}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationsView
            notifications={notifications}
            onMarkAllAsRead={handleMarkAllNotificationsAsRead}
            onSelectPlaceById={handleSelectPlaceById}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            userProfile={userProfile}
            onUpdateProfile={(updated) => setUserProfile(prev => ({ ...prev, ...updated }))}
            savedPlaces={savedPlacesList}
            onSelectPlace={(place) => setSelectedPlaceForDetail(place)}
            onOpenDirections={(place) => setSelectedPlaceForDirections(place)}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
            onSaveToast={showToast}
          />
        )}

      </main>

      {/* Global Modals */}

      {/* Place Detail & Photo Gallery Lightbox Modal */}
      {selectedPlaceForDetail && (
        <PlaceDetailModal
          place={selectedPlaceForDetail}
          onClose={() => setSelectedPlaceForDetail(null)}
          isSaved={savedPlaceIds.includes(selectedPlaceForDetail.id)}
          onToggleSave={handleToggleSavePlace}
          onOpenDirections={(place) => setSelectedPlaceForDirections(place)}
          onOpenWriteReview={(place) => setSelectedPlaceForReview(place)}
          collections={collections}
          onAddToCollection={handleAddToCollection}
          onHelpfulVote={handleHelpfulVote}
        />
      )}

      {/* Turn-by-Turn Simulated Directions Modal */}
      {selectedPlaceForDirections && (
        <DirectionsModal
          place={selectedPlaceForDirections}
          onClose={() => setSelectedPlaceForDirections(null)}
        />
      )}

      {/* Write a Review Modal */}
      {selectedPlaceForReview && (
        <WriteReviewModal
          place={selectedPlaceForReview}
          onClose={() => setSelectedPlaceForReview(null)}
          onSubmitReview={handleSubmitReview}
        />
      )}

      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-70 bg-[#1A1A1A] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-[#C5A059]/40 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0" />
          <span className="text-xs font-semibold tracking-wide font-sans">{toastMessage}</span>
        </div>
      )}

      {/* Editorial Footer */}
      <footer className="bg-[#F9F8F6] border-t border-[#1A1A1A]/10 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#1A1A1A]/60">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <span className="font-bold text-[#1A1A1A] font-serif text-base">
              Local<span className="italic text-[#C5A059] font-normal">Lens</span>
            </span>
            <span className="hidden sm:inline">•</span>
            <span>Issue No. 04 • Curated neighborhood registry & authentic local chronicles in {selectedCity}</span>
          </div>
          <div className="flex items-center gap-6 font-bold uppercase tracking-wider text-[11px]">
            <button onClick={() => setActiveTab('explore')} className="hover:text-[#C5A059] transition-colors">Explore</button>
            <button onClick={() => setActiveTab('map')} className="hover:text-[#C5A059] transition-colors">Atlas</button>
            <button onClick={() => setActiveTab('categories')} className="hover:text-[#C5A059] transition-colors">Index</button>
            <button onClick={() => setActiveTab('collections')} className="hover:text-[#C5A059] transition-colors">Saved</button>
            <button onClick={() => setActiveTab('settings')} className="hover:text-[#C5A059] transition-colors">Settings</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
