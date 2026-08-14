import React, { useState } from 'react';
import { 
  FolderHeart, 
  Plus, 
  Lock, 
  Globe, 
  MapPin, 
  Star, 
  Heart, 
  Navigation, 
  Trash2, 
  Share2, 
  ChevronRight, 
  ArrowLeft,
  X,
  Sparkles,
  FolderPlus
} from 'lucide-react';
import { Collection, Place } from '../types';

interface CollectionsViewProps {
  collections: Collection[];
  places: Place[];
  onSelectPlace: (place: Place) => void;
  onToggleSavePlace: (placeId: string) => void;
  onCreateCollection: (name: string, description: string, isPrivate: boolean) => void;
  onRemoveFromCollection: (collectionId: string, placeId: string) => void;
  onOpenDirections: (place: Place) => void;
  onViewOnMap: () => void;
}

export const CollectionsView: React.FC<CollectionsViewProps> = ({
  collections,
  places,
  onSelectPlace,
  onToggleSavePlace,
  onCreateCollection,
  onRemoveFromCollection,
  onOpenDirections,
  onViewOnMap
}) => {
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [newColDesc, setNewColDesc] = useState('');
  const [newColPrivate, setNewColPrivate] = useState(false);

  const selectedCollection = collections.find(c => c.id === selectedCollectionId);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newColName.trim()) {
      onCreateCollection(newColName.trim(), newColDesc.trim(), newColPrivate);
      setNewColName('');
      setNewColDesc('');
      setNewColPrivate(false);
      setIsCreateModalOpen(false);
    }
  };

  // If inside a collection
  if (selectedCollection) {
    const colPlaces = places.filter(p => selectedCollection.placeIds.includes(p.id));

    return (
      <div className="space-y-8 pb-16">
        {/* Back header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            onClick={() => setSelectedCollectionId(null)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] bg-white hover:bg-[#F9F8F6] border border-[#1A1A1A]/10 px-3.5 py-2 rounded-xl transition-colors self-start"
          >
            <ArrowLeft className="w-4 h-4 text-[#C5A059]" />
            <span>All Curated Compendiums</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onViewOnMap}
              className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2"
            >
              <MapPin className="w-4 h-4 text-[#C5A059]" />
              <span>Cartographic View</span>
            </button>
          </div>
        </div>

        {/* Collection Header Banner */}
        <div className="p-6 sm:p-8 bg-white rounded-3xl border border-[#1A1A1A]/10 shadow-xs flex flex-col sm:flex-row gap-6 items-start">
          <img
            src={selectedCollection.coverPhoto}
            alt={selectedCollection.name}
            className="w-full sm:w-48 h-44 rounded-2xl object-cover border border-[#1A1A1A]/10"
          />

          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] bg-[#C5A059]/10 px-2.5 py-0.5 rounded-md border border-[#C5A059]/30">
                {selectedCollection.category}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-[#1A1A1A]/60 font-sans">
                {selectedCollection.isPrivate ? (
                  <>
                    <Lock className="w-3.5 h-3.5 text-[#1A1A1A]/40" /> Confidential Archive
                  </>
                ) : (
                  <>
                    <Globe className="w-3.5 h-3.5 text-emerald-700" /> Public Anthology
                  </>
                )}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] font-serif">
              {selectedCollection.name}
            </h1>

            <p className="text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed max-w-xl font-sans">
              {selectedCollection.description}
            </p>

            <div className="text-xs text-[#1A1A1A]/50 font-serif pt-1">
              {colPlaces.length} Curated Spots • {selectedCollection.updatedAt}
            </div>
          </div>
        </div>

        {/* Saved Places List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#1A1A1A] font-serif">
            Archived Entries ({colPlaces.length})
          </h2>

          {colPlaces.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {colPlaces.map((place) => (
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
                      onClick={() => onRemoveFromCollection(selectedCollection.id, place.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-[#1A1A1A]/80 hover:bg-rose-700 text-white backdrop-blur-md transition-colors"
                      title="Remove from this collection"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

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
              <p className="text-sm font-serif font-bold">This compendium is currently void of records.</p>
              <p className="text-xs text-[#1A1A1A]/50 mt-1 font-sans">Explore places in the index and click "Add to List" to curate spots here.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Master Collections Overview Grid
  return (
    <div className="space-y-8 pb-16">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1A1A]/10 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#C5A059]/10 text-[#C5A059]">
              <FolderHeart className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-bold text-[#1A1A1A] font-serif">
              Curated Anthologies & Lists
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mt-1.5 font-sans">
            Curate personalized architectural itineraries, culinary anthologies, and neighborhood archives.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-[#C5A059]" />
            <span>New Compendium</span>
          </button>
        </div>
      </div>

      {/* Bento Grid of Collections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((col) => {
          const colPlacesCount = places.filter(p => col.placeIds.includes(p.id)).length;
          return (
            <div
              key={col.id}
              onClick={() => setSelectedCollectionId(col.id)}
              className="group cursor-pointer rounded-2xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-[#1A1A1A]/5">
                <img
                  src={col.coverPhoto}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />

                <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1A1A1A]/90 backdrop-blur-md text-white text-[10px] font-serif uppercase tracking-wider">
                  {col.isPrivate ? (
                    <>
                      <Lock className="w-3 h-3 text-[#C5A059]" />
                      <span>Private</span>
                    </>
                  ) : (
                    <>
                      <Globe className="w-3 h-3 text-emerald-400" />
                      <span>Public</span>
                    </>
                  )}
                </div>

                <div className="absolute bottom-3 left-3 text-white">
                  <span className="text-xs font-serif font-bold text-[#C5A059]">
                    {colPlacesCount} Curated Archives
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors font-serif">
                    {col.name}
                  </h3>
                  <p className="text-xs text-[#1A1A1A]/70 mt-1 leading-relaxed line-clamp-2 font-sans">
                    {col.description}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between text-xs text-[#1A1A1A]/50 font-serif">
                  <span>{col.updatedAt}</span>
                  <span className="font-bold text-[#C5A059] flex items-center gap-1 group-hover:translate-x-1 transition-transform uppercase tracking-wider text-[10px]">
                    Inspect <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* New Collection Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#F9F8F6] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#1A1A1A]/10 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/10">
              <h3 className="text-lg font-bold text-[#1A1A1A] font-serif flex items-center gap-2">
                <FolderPlus className="w-5 h-5 text-[#C5A059]" />
                <span>Establish New Compendium</span>
              </h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-[#1A1A1A]/40 hover:text-[#1A1A1A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4 font-sans">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70 block mb-1">
                  Compendium Title *
                </label>
                <input
                  type="text"
                  required
                  value={newColName}
                  onChange={(e) => setNewColName(e.target.value)}
                  placeholder="e.g. Historic Parlors & Tea Salons"
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#1A1A1A]/10 rounded-xl focus:border-[#C5A059] focus:outline-hidden text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70 block mb-1">
                  Contextual Description
                </label>
                <textarea
                  rows={3}
                  value={newColDesc}
                  onChange={(e) => setNewColDesc(e.target.value)}
                  placeholder="Articulate the purpose and atmosphere of this anthology..."
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#1A1A1A]/10 rounded-xl focus:border-[#C5A059] focus:outline-hidden text-[#1A1A1A]"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#1A1A1A]/10">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-[#1A1A1A] font-serif">Classify as Private</span>
                  <p className="text-[11px] text-[#1A1A1A]/50">Restricted strictly to your personal atlas</p>
                </div>
                <input
                  type="checkbox"
                  checked={newColPrivate}
                  onChange={(e) => setNewColPrivate(e.target.checked)}
                  className="w-4 h-4 accent-[#C5A059] rounded-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/60 hover:bg-white rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-white bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] rounded-xl shadow-md transition-colors"
                >
                  Save Compendium
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
