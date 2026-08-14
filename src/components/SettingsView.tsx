import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  MapPin, 
  Compass, 
  Bell, 
  ShieldCheck, 
  User, 
  Check, 
  Globe, 
  Radio, 
  Sparkles,
  Save,
  CheckCircle2
} from 'lucide-react';
import { CITIES_LIST } from '../data/mockData';

interface SettingsViewProps {
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  onSaveToast: (msg: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  selectedCity,
  setSelectedCity,
  onSaveToast
}) => {
  const [activeSettingsTab, setActiveSettingsTab] = useState<'location' | 'account' | 'notifications' | 'privacy'>('location');
  const [distanceUnit, setDistanceUnit] = useState<'miles' | 'km'>('miles');
  const [preciseLocation, setPreciseLocation] = useState(true);
  const [defaultRadius, setDefaultRadius] = useState(10);
  const [tempCity, setTempCity] = useState(selectedCity);
  const [emailDigest, setEmailDigest] = useState(true);
  const [instantAlerts, setInstantAlerts] = useState(true);

  const handleSave = () => {
    setSelectedCity(tempCity);
    onSaveToast('Settings and preferences saved successfully!');
  };

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1A1A]/10 shadow-xs flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A1A] font-serif">
            Apparatus & Configuration
          </h1>
          <p className="text-xs sm:text-sm text-[#1A1A1A]/60 mt-1 font-sans">
            Customize search parameters, default municipal atlas, and notification criteria.
          </p>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Settings Left Navigation Sidebar */}
        <div className="md:col-span-4 space-y-2">
          <div className="bg-white p-3 rounded-2xl border border-[#1A1A1A]/10 shadow-xs space-y-1">
            {[
              { id: 'location', label: 'Cartographic Settings', icon: MapPin, desc: 'City, units & exploration radius' },
              { id: 'account', label: 'Patron Profile', icon: User, desc: 'Name, credentials & editorial bio' },
              { id: 'notifications', label: 'Dispatches & Alerts', icon: Bell, desc: 'Curated digests & announcements' },
              { id: 'privacy', label: 'Security & Visibility', icon: ShieldCheck, desc: 'Anthology privacy levels' }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSettingsTab(tab.id as any)}
                  className={`w-full p-3 rounded-xl text-left transition-all flex items-start gap-3 ${
                    activeSettingsTab === tab.id
                      ? 'bg-[#1A1A1A] text-[#C5A059] font-bold shadow-xs'
                      : 'text-[#1A1A1A]/80 hover:bg-[#F9F8F6]'
                  }`}
                >
                  <Icon className={`w-4 h-4 mt-0.5 ${activeSettingsTab === tab.id ? 'text-[#C5A059]' : 'text-[#1A1A1A]/40'}`} />
                  <div>
                    <span className="text-xs font-serif font-bold block">{tab.label}</span>
                    <span className={`text-[11px] font-sans ${activeSettingsTab === tab.id ? 'text-[#C5A059]/80' : 'text-[#1A1A1A]/50'}`}>{tab.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Settings Right Form Panel */}
        <div className="md:col-span-8">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#1A1A1A]/10 shadow-xs space-y-6">
            
            {activeSettingsTab === 'location' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-[#1A1A1A] font-serif">
                    Cartographic & Metric Configuration
                  </h3>
                  <p className="text-xs text-[#1A1A1A]/60 mt-0.5 font-sans">
                    Configure your primary exploration base and preferred metric units.
                  </p>
                </div>

                {/* Default City Selector */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70 block">
                    Primary Regional Atlas
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {CITIES_LIST.map((city) => (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => setTempCity(city.name)}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                          tempCity === city.name
                            ? 'bg-[#C5A059]/10 border-[#C5A059] text-[#1A1A1A] ring-1 ring-[#C5A059]'
                            : 'bg-[#F9F8F6] border-[#1A1A1A]/10 hover:bg-white text-[#1A1A1A]/80'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className={`w-4 h-4 ${tempCity === city.name ? 'text-[#C5A059]' : 'text-[#1A1A1A]/40'}`} />
                          <div>
                            <p className="text-xs font-serif font-bold">{city.name}</p>
                            <p className="text-[10px] text-[#1A1A1A]/50 font-sans">{city.region}</p>
                          </div>
                        </div>
                        {tempCity === city.name && <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Distance Unit Radio Cards */}
                <div className="space-y-2 font-sans">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70 block">
                    Distance Metric Standard
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDistanceUnit('miles')}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        distanceUnit === 'miles'
                          ? 'bg-[#1A1A1A] text-[#C5A059] border-[#1A1A1A] shadow-md'
                          : 'bg-[#F9F8F6] text-[#1A1A1A]/80 border-[#1A1A1A]/10 hover:bg-white'
                      }`}
                    >
                      <span className="text-xs font-serif font-bold block">Miles (mi)</span>
                      <span className="text-[11px] opacity-80 font-normal">Standard Imperial</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDistanceUnit('km')}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        distanceUnit === 'km'
                          ? 'bg-[#1A1A1A] text-[#C5A059] border-[#1A1A1A] shadow-md'
                          : 'bg-[#F9F8F6] text-[#1A1A1A]/80 border-[#1A1A1A]/10 hover:bg-white'
                      }`}
                    >
                      <span className="text-xs font-serif font-bold block">Kilometers (km)</span>
                      <span className="text-[11px] opacity-80 font-normal">International Metric</span>
                    </button>
                  </div>
                </div>

                {/* Precise Location Toggle */}
                <div className="p-4 rounded-2xl bg-[#F9F8F6] border border-[#1A1A1A]/10 flex items-center justify-between font-sans">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-[#1A1A1A] font-serif">Precise Geolocation Triangulation</span>
                    <p className="text-[11px] text-[#1A1A1A]/60">
                      Calculates exact pedestrian duration and turn-by-turn routing steps
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreciseLocation(!preciseLocation)}
                    className={`w-11 h-6 rounded-full transition-colors relative ${
                      preciseLocation ? 'bg-[#C5A059]' : 'bg-[#1A1A1A]/20'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform transform ${
                        preciseLocation ? 'translate-x-5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>

                {/* Default Search Radius */}
                <div className="space-y-2 font-sans">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/70">Default Discovery Radius</span>
                    <span className="text-[#C5A059] font-serif">{defaultRadius} {distanceUnit}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="25"
                    value={defaultRadius}
                    onChange={(e) => setDefaultRadius(parseInt(e.target.value))}
                    className="w-full accent-[#C5A059]"
                  />
                  <div className="flex justify-between text-[10px] text-[#1A1A1A]/50 font-serif font-semibold">
                    <span>1 {distanceUnit} (Quarter)</span>
                    <span>10 {distanceUnit} (Metropolitan)</span>
                    <span>25 {distanceUnit} (Regional)</span>
                  </div>
                </div>

              </div>
            )}

            {activeSettingsTab === 'notifications' && (
              <div className="space-y-6 font-sans">
                <div>
                  <h3 className="text-base font-bold text-[#1A1A1A] font-serif">
                    Dispatch Preferences
                  </h3>
                  <p className="text-xs text-[#1A1A1A]/60 mt-0.5">
                    Select what updates and cultural bulletins you wish to receive.
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-[#1A1A1A]/10 bg-[#F9F8F6] cursor-pointer hover:bg-white">
                    <div>
                      <p className="text-xs font-bold text-[#1A1A1A] font-serif">Weekly Curatorial Digest</p>
                      <p className="text-[11px] text-[#1A1A1A]/60">Receive top trending cafes and new hidden spots every Friday</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={emailDigest}
                      onChange={(e) => setEmailDigest(e.target.checked)}
                      className="accent-[#C5A059] w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-[#1A1A1A]/10 bg-[#F9F8F6] cursor-pointer hover:bg-white">
                    <div>
                      <p className="text-xs font-bold text-[#1A1A1A] font-serif">Critique Appraisals & Community Reactions</p>
                      <p className="text-[11px] text-[#1A1A1A]/60">Alerts when fellow patrons upvote your photographs and reviews</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={instantAlerts}
                      onChange={(e) => setInstantAlerts(e.target.checked)}
                      className="accent-[#C5A059] w-4 h-4"
                    />
                  </label>
                </div>
              </div>
            )}

            {activeSettingsTab === 'account' && (
              <div className="space-y-4 text-xs text-[#1A1A1A]/70 font-sans">
                <h3 className="text-base font-bold text-[#1A1A1A] font-serif">Patron Profile</h3>
                <p>Manage your login credentials, public guide handle, and social links in the Profile tab.</p>
              </div>
            )}

            {activeSettingsTab === 'privacy' && (
              <div className="space-y-4 text-xs text-[#1A1A1A]/70 font-sans">
                <h3 className="text-base font-bold text-[#1A1A1A] font-serif">Privacy & Discretion</h3>
                <p>Control who can inspect your curated anthologies, bookmarks, and discovery journals.</p>
              </div>
            )}

            {/* Save Button */}
            <div className="pt-4 border-t border-[#1A1A1A]/10 flex justify-end">
              <button
                type="button"
                onClick={handleSave}
                className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#C5A059] hover:text-[#1A1A1A] text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4 text-[#C5A059]" />
                <span>Preserve Preferences</span>
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
