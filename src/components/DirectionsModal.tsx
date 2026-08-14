import React, { useState } from 'react';
import { 
  X, 
  Navigation, 
  MapPin, 
  Clock, 
  Footprints, 
  Bus, 
  Car, 
  Bike, 
  CheckCircle2, 
  Compass, 
  ExternalLink,
  Share2
} from 'lucide-react';
import { Place } from '../types';

interface DirectionsModalProps {
  place: Place;
  onClose: () => void;
}

export const DirectionsModal: React.FC<DirectionsModalProps> = ({ place, onClose }) => {
  const [transportMode, setTransportMode] = useState<'walk' | 'transit' | 'drive' | 'bike'>('walk');

  const modes = [
    { id: 'walk', label: 'Walking', time: '12 min', dist: place.distance, icon: Footprints },
    { id: 'transit', label: 'Transit', time: '8 min', dist: 'Muni 14 / Bus', icon: Bus },
    { id: 'drive', label: 'Driving', time: '4 min', dist: place.distance, icon: Car },
    { id: 'bike', label: 'Biking', time: '6 min', dist: place.distance, icon: Bike },
  ] as const;

  const currentMode = modes.find(m => m.id === transportMode) || modes[0];

  const steps = [
    { text: 'Start near your current location heading northeast on Market St.', dist: '0.1 mi', icon: '🚶' },
    { text: `Turn right onto ${place.neighborhood} corridor toward Valencia / Green St.`, dist: '0.2 mi', icon: '➡️' },
    { text: `Continue past the historic park for 350 feet.`, dist: '350 ft', icon: '🌳' },
    { text: `Arrive at ${place.name} on the right (${place.address}).`, dist: 'Destination', icon: '📍' }
  ];

  return (
    <div className="fixed inset-0 z-60 bg-[#1A1A1A]/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#F9F8F6] rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#1A1A1A]/10 animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="p-5 bg-[#1A1A1A] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#C5A059] text-[#1A1A1A] font-bold">
              <Navigation className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold font-serif">Itinerary to {place.name}</h3>
              <p className="text-xs text-white/70 font-sans">{place.address}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Transport Modes Bar */}
        <div className="p-4 bg-white border-b border-[#1A1A1A]/10">
          <div className="grid grid-cols-4 gap-2">
            {modes.map((m) => {
              const Icon = m.icon;
              const isSelected = transportMode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setTransportMode(m.id)}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    isSelected
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm'
                      : 'bg-[#F9F8F6] text-[#1A1A1A]/70 border-[#1A1A1A]/10 hover:border-[#C5A059]'
                  }`}
                >
                  <Icon className={`w-4 h-4 mx-auto mb-1 ${isSelected ? 'text-[#C5A059]' : ''}`} />
                  <span className="text-[11px] font-bold font-serif block">{m.time}</span>
                  <span className="text-[9px] uppercase tracking-wider opacity-70 block truncate">{m.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Route Steps and Estimated Summary */}
        <div className="p-6 space-y-4 max-h-[380px] overflow-y-auto font-sans">
          
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] shadow-xs">
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#C5A059]" />
              <div>
                <p className="text-xs font-bold font-serif">Optimal Route • {currentMode.time}</p>
                <p className="text-[11px] text-[#1A1A1A]/60">{place.distance} • Light pedestrian flow</p>
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-900 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
              {place.isOpen ? 'Open Now' : 'Closed'}
            </span>
          </div>

          <div className="space-y-3 pt-2">
            <h4 className="text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest">
              Sequential Landmarks
            </h4>
            <div className="space-y-2">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white border border-[#1A1A1A]/10 text-xs shadow-xs"
                >
                  <span className="text-base shrink-0 mt-0.5">{step.icon}</span>
                  <div className="flex-1">
                    <p className="font-medium text-[#1A1A1A] leading-snug">{step.text}</p>
                    <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider">{step.dist}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Action Footer */}
        <div className="p-4 bg-white border-t border-[#1A1A1A]/10 flex justify-between items-center gap-3">
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(place.name + ' ' + place.address)}`}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/70 hover:text-[#C5A059] flex items-center gap-1.5"
          >
            <span>External Mapping</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors"
          >
            Conclude
          </button>
        </div>

      </div>
    </div>
  );
};
