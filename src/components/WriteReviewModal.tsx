import React, { useState } from 'react';
import { 
  X, 
  Star, 
  Camera, 
  Sparkles, 
  Check, 
  UploadCloud, 
  Heart,
  CheckCircle2
} from 'lucide-react';
import { Place, Review } from '../types';

interface WriteReviewModalProps {
  place: Place;
  onClose: () => void;
  onSubmitReview: (placeId: string, review: Review) => void;
}

export const WriteReviewModal: React.FC<WriteReviewModalProps> = ({
  place,
  onClose,
  onSubmitReview
}) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [attachedPhotos, setAttachedPhotos] = useState<string[]>([]);

  const availableTags = [
    'Great Pour-Over',
    'Quiet Workspace',
    'Fast WiFi',
    'Dog Friendly',
    'Romantic Atmosphere',
    'Attentive Staff',
    'Generous Portions',
    'Hidden Courtyard'
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSimulateAddPhoto = () => {
    const demoPhotos = [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80'
    ];
    const nextPhoto = demoPhotos[attachedPhotos.length % demoPhotos.length];
    setAttachedPhotos(prev => [...prev, nextPhoto]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      const newReview: Review = {
        id: `rev-${Date.now()}`,
        authorName: 'Alex Rivera',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
        authorBadge: 'Level 4 Local Explorer',
        rating,
        date: 'Just now',
        title: title.trim() || 'Verified Explorer Review',
        content: content.trim(),
        photos: attachedPhotos,
        helpfulCount: 1,
        visitedDate: 'May 2025',
        categories: { atmosphere: rating, service: rating, value: rating, quality: rating }
      };

      onSubmitReview(place.id, newReview);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-60 bg-[#1A1A1A]/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#F9F8F6] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#1A1A1A]/10 animate-in fade-in zoom-in-95 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-white border-b border-[#1A1A1A]/10 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#1A1A1A] font-serif">
              Appraisal for {place.name}
            </h3>
            <p className="text-xs text-[#1A1A1A]/60 font-sans">{place.neighborhood} • {place.categoryName}</p>
          </div>
          <button onClick={onClose} className="p-1 text-[#1A1A1A]/40 hover:text-[#1A1A1A]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1 font-sans">
          
          {/* Star Rating Interactive Selector */}
          <div className="text-center space-y-2 py-2">
            <label className="text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest block">
              Overall Appraisal Grade
            </label>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 focus:outline-hidden transition-transform transform hover:scale-125"
                >
                  <Star
                    className={`w-8 h-8 ${
                      (hoverRating || rating) >= star
                        ? 'fill-[#C5A059] text-[#C5A059]'
                        : 'text-[#1A1A1A]/10 fill-transparent'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs font-serif font-bold text-[#C5A059]">
              {rating === 5 && 'Exemplary • An essential local archive'}
              {rating === 4 && 'Commendable • Highly recommended'}
              {rating === 3 && 'Moderate • Satisfactory with reservations'}
              {rating <= 2 && 'Requires refinement'}
            </p>
          </div>

          {/* Title */}
          <div>
            <label className="text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-wider block mb-1">
              Headline Critique
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Exceptional pour-over & serene garden sanctuary"
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#1A1A1A]/10 rounded-xl focus:border-[#C5A059] focus:outline-hidden text-[#1A1A1A]"
            />
          </div>

          {/* Content */}
          <div>
            <label className="text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-wider block mb-1">
              Detailed Perspective & Annotations *
            </label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Describe the architectural nuance, culinary highlights, seating arrangements, ideal visiting times, or connectivity..."
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#1A1A1A]/10 rounded-xl focus:border-[#C5A059] focus:outline-hidden text-[#1A1A1A]"
            />
          </div>

          {/* Quick Highlight Tags */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-wider block">
              Distinguishing Characteristics
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 text-xs rounded-lg transition-colors ${
                    selectedTags.includes(tag)
                      ? 'bg-[#1A1A1A] text-white font-serif font-bold'
                      : 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:border-[#C5A059]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Attachments */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-[#1A1A1A]/70 uppercase tracking-wider block">
              Accompanying Photography
            </label>
            <div className="flex flex-wrap gap-2 items-center">
              {attachedPhotos.map((photo, i) => (
                <div key={i} className="relative w-16 h-16 rounded-xl overflow-hidden border border-[#1A1A1A]/10">
                  <img src={photo} alt="Upload preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setAttachedPhotos(prev => prev.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 p-0.5 bg-[#1A1A1A]/80 text-white rounded-full"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={handleSimulateAddPhoto}
                className="w-16 h-16 rounded-xl border border-dashed border-[#1A1A1A]/20 hover:border-[#C5A059] bg-white flex flex-col items-center justify-center text-[#1A1A1A]/40 hover:text-[#C5A059] transition-colors"
                title="Add photo"
              >
                <Camera className="w-5 h-5" />
                <span className="text-[9px] mt-0.5 font-bold uppercase tracking-wider">+ Image</span>
              </button>
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-[#1A1A1A]/10 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/60 hover:bg-white rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-md transition-all"
            >
              Publish Critique
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
