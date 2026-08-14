import React, { useState } from 'react';
import { 
  Bell, 
  Check, 
  Sparkles, 
  Heart, 
  Star, 
  MessageSquare, 
  MapPin, 
  Trash2, 
  ArrowRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import { NotificationItem, Place } from '../types';

interface NotificationsViewProps {
  notifications: NotificationItem[];
  onMarkAllAsRead: () => void;
  onSelectPlaceById: (placeId: string) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onMarkAllAsRead,
  onSelectPlaceById
}) => {
  const [filterType, setFilterType] = useState<'all' | 'recommendation' | 'social' | 'review'>('all');

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const filteredNotifs = notifications.filter(n => {
    if (filterType === 'all') return true;
    return n.type === filterType;
  });

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'recommendation':
        return <Sparkles className="w-4 h-4 text-amber-600" />;
      case 'social':
        return <Heart className="w-4 h-4 text-rose-500" />;
      case 'review':
        return <Star className="w-4 h-4 text-amber-500 fill-amber-500" />;
      case 'system':
        return <Award className="w-4 h-4 text-purple-600" />;
      default:
        return <Bell className="w-4 h-4 text-slate-500" />;
    }
  };

  const groups = ['Today', 'Yesterday', 'Earlier'] as const;

  return (
    <div className="space-y-8 pb-16 max-w-3xl mx-auto">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1A1A]/10 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#1A1A1A] font-serif flex items-center gap-2">
              <span>Dispatches & Activity</span>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-[10px] font-bold bg-[#1A1A1A] text-[#C5A059] uppercase tracking-wider rounded-md border border-[#C5A059]/40">
                  {unreadCount} new
                </span>
              )}
            </h1>
            <p className="text-xs text-[#1A1A1A]/60 mt-1 font-sans">
              Stay informed on regional editorial dispatches, saved archives, and community discourse.
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={onMarkAllAsRead}
            className="px-4 py-2 bg-[#F9F8F6] hover:bg-[#1A1A1A] hover:text-white border border-[#1A1A1A]/10 text-[#1A1A1A] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Check className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar font-sans">
        {[
          { id: 'all', label: 'All Dispatches' },
          { id: 'recommendation', label: 'Curated Picks' },
          { id: 'social', label: 'Community Notes' },
          { id: 'review', label: 'Critiques' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilterType(tab.id as any)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
              filterType === tab.id
                ? 'bg-[#1A1A1A] text-[#C5A059] shadow-xs'
                : 'bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:bg-[#F9F8F6]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grouped Notifications List */}
      <div className="space-y-6">
        {groups.map((group) => {
          const groupNotifs = filteredNotifs.filter(n => n.timeGroup === group);
          if (groupNotifs.length === 0) return null;

          return (
            <div key={group} className="space-y-3">
              <h3 className="text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest px-2 font-serif">
                {group}
              </h3>

              <div className="bg-white rounded-2xl border border-[#1A1A1A]/10 divide-y divide-[#1A1A1A]/10 overflow-hidden shadow-xs">
                {groupNotifs.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => notif.linkPlaceId && onSelectPlaceById(notif.linkPlaceId)}
                    className={`p-4 sm:p-5 flex items-start gap-4 transition-colors ${
                      !notif.isRead ? 'bg-[#C5A059]/5 border-l-4 border-l-[#C5A059]' : 'hover:bg-[#F9F8F6]'
                    } ${notif.linkPlaceId ? 'cursor-pointer group' : ''}`}
                  >
                    <div className="p-2.5 rounded-xl bg-[#F9F8F6] border border-[#1A1A1A]/10 shrink-0 mt-0.5">
                      {getNotifIcon(notif.type)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors font-serif">
                          {notif.title}
                        </h4>
                        <span className="text-[10px] text-[#1A1A1A]/40 font-serif whitespace-nowrap">
                          {notif.time}
                        </span>
                      </div>

                      <p className="text-xs text-[#1A1A1A]/70 mt-1 leading-relaxed font-sans">
                        {notif.message}
                      </p>

                      {/* Photo Thumbnail if any */}
                      {notif.image && (
                        <div className="mt-3 relative rounded-xl overflow-hidden w-28 h-18 border border-[#1A1A1A]/10">
                          <img
                            src={notif.image}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {notif.linkPlaceId && (
                        <div className="mt-2.5 flex items-center gap-1 text-[11px] font-bold text-[#C5A059] group-hover:translate-x-0.5 transition-transform uppercase tracking-wider text-[10px]">
                          <span>Inspect curated location</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
