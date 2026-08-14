export type CategoryId = 
  | 'food-drink'
  | 'cafes'
  | 'arts-culture'
  | 'outdoors'
  | 'shopping'
  | 'health-fitness'
  | 'nightlife'
  | 'hidden-gems';

export interface Amenity {
  id: string;
  name: string;
  icon: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorBadge?: string;
  rating: number;
  date: string;
  title?: string;
  content: string;
  photos?: string[];
  helpfulCount: number;
  visitedDate?: string;
  categories?: {
    atmosphere?: number;
    service?: number;
    value?: number;
    quality?: number;
  };
}

export interface Place {
  id: string;
  name: string;
  tagline: string;
  category: CategoryId;
  categoryName: string;
  cuisineOrType: string;
  description: string;
  rating: number;
  reviewCount: number;
  priceLevel: '$' | '$$' | '$$$' | '$$$$';
  distance: string; // e.g. "0.4 mi"
  distanceMiles: number;
  address: string;
  neighborhood: string;
  city: string;
  phone: string;
  website: string;
  isOpen: boolean;
  hoursToday: string;
  allHours: { day: string; hours: string }[];
  coordinates: {
    lat: number;
    lng: number;
    mapX: number; // percentage 0-100 for responsive simulated map
    mapY: number; // percentage 0-100
  };
  photos: string[];
  coverPhoto: string;
  amenities: string[];
  tags: string[];
  isStaffPick?: boolean;
  isTrending?: boolean;
  isPopular?: boolean;
  badgeText?: string;
  reviews: Review[];
  ratingBreakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  subScores: {
    atmosphere: number;
    service: number;
    value: number;
    quality: number;
  };
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  coverPhoto: string;
  placeIds: string[];
  isPrivate: boolean;
  updatedAt: string;
  category: string;
}

export interface NotificationItem {
  id: string;
  type: 'recommendation' | 'social' | 'review' | 'system';
  title: string;
  message: string;
  time: string;
  timeGroup: 'Today' | 'Yesterday' | 'Earlier';
  isRead: boolean;
  image?: string;
  linkPlaceId?: string;
}

export interface UserProfile {
  name: string;
  handle: string;
  avatar: string;
  level: string;
  bio: string;
  location: string;
  reviewsCount: number;
  followersCount: string;
  savedPlacesCount: number;
  photosCount: number;
  visitedCount: number;
}

export interface FilterState {
  query: string;
  city: string;
  category: string; // 'all' or CategoryId
  priceRanges: string[]; // ['$', '$$']
  maxDistance: number; // in miles
  minRating: number; // 0, 4.0, 4.5
  openNowOnly: boolean;
  selectedAmenities: string[];
  sortBy: 'recommended' | 'rating' | 'distance' | 'reviews' | 'price-asc' | 'price-desc';
}

export type ActiveTab = 
  | 'explore'
  | 'map'
  | 'categories'
  | 'search'
  | 'collections'
  | 'reviews'
  | 'profile'
  | 'notifications'
  | 'settings';
