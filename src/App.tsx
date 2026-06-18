import React, { useState, useEffect, useRef, Component, ErrorInfo, ReactNode } from 'react';
import { itineraryData, flightList, accommodationList, emergencyContacts } from './data';
import { Attraction, DayItinerary } from './types';
import { LiveWeatherCard, LiveWeatherInlineBadge } from './components/LiveWeather';

// ============================================================================
// CUSTOM INLINE SVG ICONS (Ensures 100% stability without any external fonts/libs)
// ============================================================================

function SunIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function CloudIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.7-3.41-3.7-6-7.5-6-4.57 0-8.1 3.73-7.5 8.24A4.5 4.5 0 0 0 5.5 22h12a3.5 3.5 0 0 0 0-7z" strokeLinejoin="round"/>
    </svg>
  );
}

function RainIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 13a4 4 0 0 0-8 0" />
      <path d="M12 5V3M20 11h2M2 11h2M12 21v-2" />
      <path d="M8 15v3M12 16v3M16 15v3" />
    </svg>
  );
}

function WindIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2M12.59 19.59A2 2 0 1 0 14 16H2M16.59 12.59A2 2 0 1 1 18 16H2" />
    </svg>
  );
}

function MapPinIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ChevronDownIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function ChevronUpIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="18 15 12 9 6 15" />
    </svg>
  );
}

function CalendarIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function CompassIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

function SuitcaseIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function AlertIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function HeartIcon({ className = "w-4 h-4", filled = false }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill={filled ? "currentColor" : "none"} />
    </svg>
  );
}

function PlaneIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}

function BedIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4v16M2 8h20M2 12h18A2 2 0 0 1 22 14v4M6 16v4M18 16v4" />
    </svg>
  );
}

// ============================================================================
// IMAGE WITH FALLBACK (Guarantees zero blank spaces or broken links)
// ============================================================================

function ImageWithFallback({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [hasError, setHasError] = useState(false);
  const [loading, setLoading] = useState(true);

  // Generates premium elegant soft pastel background colors based on attraction name
  const getGradientClass = (name: string) => {
    const chars = name.split('').map(c => c.charCodeAt(0)).reduce((a, b) => a + b, 0);
    const index = chars % 4;
    const gradients = [
      'from-[#e5e0db] to-[#ccc2b8]', // Warm Sand
      'from-[#d9e6e0] to-[#b8cfc5]', // Pale Sage
      'from-[#d4dde5] to-[#b3c4d2]', // Soft Slate Blue
      'from-[#ebdceb] to-[#ceb9ce]', // Muted Heather
    ];
    return gradients[index];
  };

  return (
    <div className={`relative overflow-hidden bg-stone-100 ${className}`}>
      {loading && !hasError && (
        <div className="absolute inset-0 bg-[#f7f5f0] flex items-center justify-center">
          <div className="w-5 h-5 border border-stone-400 border-t-stone-800 rounded-full animate-spin"></div>
        </div>
      )}
      
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-opacity duration-500 ${loading ? 'opacity-0 animate-pulse' : 'opacity-100'}`}
          onLoad={() => setLoading(false)}
          onError={() => {
            setHasError(true);
            setLoading(false);
          }}
        />
      ) : null}

      {hasError && (
        <div className={`w-full h-full bg-gradient-to-tr ${getGradientClass(alt)} flex flex-col justify-between p-6 text-stone-800`}>
          <div className="text-[9px] uppercase tracking-widest font-sans font-semibold opacity-60">
            Scenic View Guide
          </div>
          <div className="font-serif text-base leading-snug font-medium text-stone-950 line-clamp-2">
            {alt}
          </div>
          <div className="text-[10px] font-mono opacity-50 flex items-center gap-1">
            <MapPinIcon className="w-3 h-3" />
            Interactive Guide Map Ready
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// WEATHER BADGE
// ============================================================================

function WeatherBadge({ temp, icon, desc }: { temp: number; icon: string; desc: string }) {
  const getIconComponent = () => {
    switch (icon) {
      case 'sunny':
        return <SunIcon className="w-4 h-4 text-amber-600" />;
      case 'cloudy':
        return <CloudIcon className="w-4 h-4 text-stone-500" />;
      case 'rainy':
        return <RainIcon className="w-4 h-4 text-blue-500" />;
      case 'windy':
        return <WindIcon className="w-4 h-4 text-sky-600" />;
      default:
        return <SunIcon className="w-4 h-4 text-amber-600" />;
    }
  };

  return (
    <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#f4f2ec] rounded-full border border-[#e3dfd5] text-stone-700 text-xs font-mono">
      {getIconComponent()}
      <span>{temp}°C</span>
      <span className="opacity-60">|</span>
      <span className="text-[10px] font-sans font-medium">{desc}</span>
    </div>
  );
}

// ============================================================================
// SIMPLE ERROR BOUNDARY COMPONENT
// ============================================================================

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state: { hasError: boolean } = { hasError: false };
  readonly props!: { children: ReactNode };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#faf9f6] flex flex-col items-center justify-center p-6 text-center text-stone-800">
          <div className="w-12 h-12 rounded-full border border-red-200 bg-red-50 flex items-center justify-center text-red-600 mb-4">
            <AlertIcon className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-lg font-medium mb-2">系統載入稍有窒礙</h2>
          <p className="text-stone-500 text-xs max-w-xs mb-4">這段高規格的東歐至大不列顛漫長旅行檔案十分詳盡，請重新載入瀏覽器或重設旅程狀態。</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-stone-900 text-white rounded text-xs tracking-wider uppercase hover:bg-stone-800 transition-colors"
          >
            重新載入
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'tools'>('itinerary');
  const [expandedAttraction, setExpandedAttraction] = useState<Record<string, boolean>>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Ref to hold horizontal scrolled date elements
  const dateScrollRef = useRef<HTMLDivElement>(null);

  // Load favorites from local storage
  useEffect(() => {
    const saved = localStorage.getItem('trip_favorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse favorites", e);
      }
    }
  }, []);

  // Toggle favorite
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = favorites.includes(id) 
      ? favorites.filter(favId => favId !== id)
      : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem('trip_favorites', JSON.stringify(updated));
  };

  const currentDayData = itineraryData.find(d => d.dayNumber === selectedDay) || itineraryData[0];

  // Auto scroll to active day element in horizontal scrollbar
  useEffect(() => {
    if (dateScrollRef.current) {
      const activeEl = dateScrollRef.current.querySelector(`[data-day="${selectedDay}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    }
  }, [selectedDay]);

  // Navigate attraction maps search
  const openMaps = (query: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    window.open(url, '_blank');
  };

  // Toggle expand individual attraction guide text
  const toggleExpand = (id: string) => {
    setExpandedAttraction(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Safe city country flag emojis or visual badges
  const getFlagEmoji = (region: string) => {
    if (region.includes('英國') || region.includes('England') || region.includes('蘇格蘭') || region.includes('Scotland')) return '🇬🇧';
    if (region.includes('捷克') || region.includes('czech')) return '🇨🇿';
    if (region.includes('奧地利') || region.includes('Austria')) return '🇦🇹';
    if (region.includes('克羅地亞') || region.includes('Croatia')) return '🇭🇷';
    return '🌍';
  };

  return (
    <ErrorBoundary>
      {/* 
        Container configured with fully Mobile-First precision:
        Implements a pristine native app simulation layout on desktop (max-w-md, elegant center alignment, stone borders), 
        and works seamlessly fullscren on native mobile devices.
      */}
      <div className="w-full max-w-sm sm:max-w-md mx-auto min-h-screen bg-[#faf9f6] flex flex-col justify-between shadow-2xl relative border-x border-[#ebe9e0] select-none text-stone-900">
        
        {/* UPPER STATUS BAR (Minimalist destination indicator replacing large bulky headlines) */}
        <div className="sticky top-0 z-40 bg-[#faf9f6]/95 backdrop-blur-md border-b border-[#e6e3d8] pt-4 pb-3 px-4 flex flex-col gap-1.5 shadow-[0_1px_3px_rgba(40,30,20,0.02)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-sans tracking-tight font-medium text-stone-600 block">
                {getFlagEmoji(currentDayData.region)} {currentDayData.region}
              </span>
              <span className="text-[10px] bg-stone-150 px-1.5 py-0.5 rounded text-stone-500 font-mono">
                {currentDayData.location}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <LiveWeatherInlineBadge locationName={currentDayData.location} />
              <WeatherBadge 
                temp={currentDayData.weather.temp} 
                icon={currentDayData.weather.icon} 
                desc={currentDayData.weather.desc} 
              />
            </div>
          </div>
          <div className="flex items-baseline justify-between mt-0.5">
            <span className="font-serif text-lg font-semibold tracking-tight text-stone-950">
              {currentDayData.location.split(' ')[0]} Day {currentDayData.dayNumber}
            </span>
            <span className="text-xs font-mono text-stone-400">
              {currentDayData.dateStr} {currentDayData.dayOfWeek}
            </span>
          </div>
        </div>

        {/* WORKSTAGE SCISSORS COMPONENT (HOME SCENE OR TOOLS VIEW) */}
        {activeTab === 'itinerary' ? (
          <div className="flex-1 flex flex-col">
            
            {/* 1. HORIZONTAL DATE SELECTOR (D1 - D25) */}
            <div 
              ref={dateScrollRef}
              className="sticky top-[73px] z-30 bg-[#faf9f6] border-b border-[#ece9df] py-3.5 px-4 overflow-x-auto no-scrollbar flex gap-2.5 active:cursor-grabbing shadow-[0_4px_12px_rgba(0,0,0,0.015)]"
            >
              {itineraryData.map((day) => {
                const isActive = day.dayNumber === selectedDay;
                return (
                  <button
                    key={day.dayNumber}
                    data-day={day.dayNumber}
                    onClick={() => setSelectedDay(day.dayNumber)}
                    className={`flex-shrink-0 min-w-[52px] h-[58px] rounded-xl flex flex-col items-center justify-center transition-all duration-300 relative border cursor-pointer ${
                      isActive 
                        ? 'bg-stone-900 border-stone-900 text-[#faf9f6] scale-102 shadow-[0_4px_10px_rgba(40,30,20,0.15)] ring-1 ring-stone-900' 
                        : 'bg-white border-[#ece9df] text-stone-500 hover:border-stone-400 hover:text-stone-850'
                    }`}
                  >
                    <span className="text-[10px] tracking-widest font-mono font-medium opacity-50">D{day.dayNumber}</span>
                    <span className={`text-xs font-sans font-bold leading-tight mt-0.5`}>{day.dateStr.split('/')[1]}</span>
                    <span className="text-[8px] font-sans opacity-60 mt-0.5">{day.dayOfWeek}</span>
                  </button>
                );
              })}
            </div>

            {/* 2. ITINERARY CARDS (Day specific attractions) */}
            <div className="flex-1 p-4 space-y-6">
              
              {currentDayData.attractions.map((att) => {
                const isExpanded = !!expandedAttraction[att.id];
                const isFav = favorites.includes(att.id);
                
                return (
                  <div 
                    key={att.id} 
                    className="bg-white rounded-3xl border border-[#ece9df] shadow-[0_6px_16px_rgba(40,30,20,0.02)] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_8px_24px_rgba(40,30,20,0.04)]"
                  >
                    {/* Attraction Visual Space */}
                    <div className="relative h-48 w-full">
                      <ImageWithFallback 
                        src={att.imageUrl} 
                        alt={`${att.name} (${att.englishName})`} 
                        className="w-full h-full"
                      />
                      
                      {/* Heart Indicator Badge */}
                      <button 
                        onClick={(e) => toggleFavorite(att.id, e)}
                        className={`absolute top-4 right-4 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center border transition-all duration-300 cursor-pointer ${
                          isFav 
                            ? 'bg-red-500/10 border-red-500/20 text-red-500' 
                            : 'bg-stone-950/10 border-white/20 text-white hover:bg-stone-950/20'
                        }`}
                      >
                        <HeartIcon className="w-4 h-4" filled={isFav} />
                      </button>

                      {/* Time slot tag overlying on image bottom */}
                      <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-950/40 backdrop-blur-md border border-white/10 text-white text-[10px] font-mono tracking-wider">
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                        {att.timeSlot}
                      </div>
                    </div>

                    {/* Content text block */}
                    <div className="p-5 flex flex-col gap-3">
                      <div>
                        <div className="text-[10px] font-mono tracking-widest text-stone-400 font-medium uppercase">
                          {att.englishName}
                        </div>
                        <h3 className="font-serif text-base font-semibold text-stone-950 mt-0.5 flex items-center justify-between">
                          {att.name}
                        </h3>
                      </div>

                      {/* Intelligent Tag List Analyzed dynamic */}
                      <div className="flex flex-wrap gap-1.5">
                        {att.tags.map((tag, idx) => {
                          // Beautiful consistent tag styling depending on category
                          const getTagStyle = (t: string) => {
                            if (t === '必吃美食' || t === '必訪景點') return 'bg-[#fcf3eb] text-[#ab5e1f] border-[#f5dfce]';
                            if (t === '需預約') return 'bg-[#fdf2f2] text-[#9c27b0] border-[#fde8e8]';
                            if (t === '攝影熱點') return 'bg-[#f0f7f3] text-[#2c7a4b] border-[#def0e5]';
                            if (t === '伴手禮') return 'bg-[#f4f1fa] text-[#673ab7] border-[#ebe5f7]';
                            return 'bg-[#f5f4ef] text-stone-600 border-stone-200';
                          };
                          
                          return (
                            <span 
                              key={idx} 
                              className={`text-[9px] px-2.5 py-0.5 rounded-full border font-sans font-medium ${getTagStyle(tag)}`}
                            >
                              {tag}
                            </span>
                          );
                        })}
                      </div>

                      {/* Guide description with expand/collapse */}
                      <div className="text-xs text-stone-600 leading-relaxed font-sans text-justify mt-1">
                        <p className={isExpanded ? '' : 'line-clamp-2'}>
                          {att.description}
                        </p>
                        
                        <div className="flex items-center justify-between border-t border-stone-100 mt-3 pt-3">
                          <button 
                            onClick={() => toggleExpand(att.id)}
                            className="flex items-center gap-1 text-stone-900 text-[10px] tracking-wider uppercase font-sans font-semibold cursor-pointer py-1"
                          >
                            <span>{isExpanded ? '收合深度導覽' : '展開深度導覽'}</span>
                            {isExpanded ? <ChevronUpIcon className="w-3 h-3" /> : <ChevronDownIcon className="w-3 h-3" />}
                          </button>

                          <button 
                            onClick={() => openMaps(att.googleMapsQuery)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-[#f4f2ec] hover:bg-[#eae7df] text-stone-850 rounded-lg text-[10px] tracking-wider font-sans font-semibold border border-[#dfdbce] transition-colors cursor-pointer"
                          >
                            <MapPinIcon className="w-3 h-3 text-stone-600" />
                            <span>GPS導航</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}

              {/* FAST SCROLL BOTTOM BAR */}
              <div className="flex items-center justify-between pt-4 border-t border-[#ece9df]">
                <button
                  disabled={selectedDay === 1}
                  onClick={() => setSelectedDay(prev => Math.max(1, prev - 1))}
                  className="px-3.5 py-1.5 border border-[#ece9df] bg-white rounded-xl text-xs text-stone-600 font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f7f5f0] transition-colors cursor-pointer flex items-center gap-1"
                >
                  <svg className="w-3.5 h-3.5 transform rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  <span>前一天</span>
                </button>
                <span className="text-stone-400 text-xs font-mono">Day {selectedDay} / 25</span>
                <button
                  disabled={selectedDay === 25}
                  onClick={() => setSelectedDay(prev => Math.min(25, prev + 1))}
                  className="px-3.5 py-1.5 border border-[#ece9df] bg-white rounded-xl text-xs text-stone-600 font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f7f5f0] transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>後一天</span>
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
              </div>

            </div>
          </div>
        ) : (
          /* ==================================================================
             TRAVEL TOOLBOX SUB-VIEW (Flights, Lodgings, Emergent contacts, LIVE Weather)
             ================================================================== */
          <div className="flex-1 p-4 space-y-6">
            
            {/* LIVE WEATHER & CLOTHING COMPONENT */}
            <LiveWeatherCard />
            
            {/* 1. FLIGHT DETAILS SUB-PANEL */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-[#f0ecdf] flex items-center justify-center text-stone-800 border border-[#dfdbcc]">
                  <PlaneIcon className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-sm font-semibold tracking-wide text-stone-900">航空航班資訊</h3>
              </div>
              
              <div className="space-y-3">
                {flightList.map(flight => (
                  <div key={flight.id} className="bg-white rounded-2xl border border-[#ece9df] p-4 shadow-[0_2px_8px_rgba(40,30,20,0.01)]">
                    <div className="flex items-center justify-between border-b border-stone-100 pb-2.5 mb-2.5">
                      <div>
                        <div className="text-xs font-serif font-bold text-stone-900">{flight.carrier}</div>
                        <div className="text-[10px] font-mono text-stone-400 mt-0.5">航班號: {flight.flightNo}</div>
                      </div>
                      <span className="text-[10px] bg-emerald-50 px-2 py-0.5 rounded-full text-emerald-700 border border-emerald-100 font-sans font-medium">
                        {flight.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-7 items-center text-center">
                      <div className="col-span-3 text-left">
                        <div className="text-xs font-mono font-semibold text-stone-800">{flight.depTime}</div>
                        <div className="text-[10px] text-stone-500 mt-0.5 truncate">{flight.departure}</div>
                      </div>
                      
                      <div className="col-span-1 flex flex-col items-center justify-center">
                        <svg className="w-4 h-4 text-stone-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <circle cx="12" cy="12" r="2" />
                        </svg>
                      </div>
                      
                      <div className="col-span-3 text-right">
                        <div className="text-xs font-mono font-semibold text-stone-800">{flight.arrTime}</div>
                        <div className="text-[10px] text-stone-500 mt-0.5 truncate">{flight.arrival}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. ACCOMMODATIONS SUB-PANEL */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-[#f0ecdf] flex items-center justify-center text-stone-800 border border-[#dfdbcc]">
                  <BedIcon className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-sm font-semibold tracking-wide text-stone-900">奢華住宿酒店清單</h3>
              </div>

              <div className="space-y-3">
                {accommodationList.map(hotel => (
                  <div key={hotel.id} className="bg-white rounded-2xl border border-[#ece9df] p-4 shadow-[0_2px_8px_rgba(40,30,20,0.01)] flex flex-col gap-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-[9px] bg-stone-150 px-2 py-0.5 rounded text-stone-500 font-mono inline-block mb-1.5">
                          {hotel.city} ({hotel.dates})
                        </div>
                        <h4 className="text-xs font-bold text-stone-900 font-serif leading-tight">{hotel.hotelName}</h4>
                        <p className="text-[10px] text-stone-400 uppercase font-mono mt-0.5">{hotel.hotelEnglishName}</p>
                      </div>
                    </div>
                    
                    <p className="text-[10px] text-stone-500 leading-snug border-t border-stone-500/5 pt-2 mt-1">
                      {hotel.address}
                    </p>

                    <div className="flex gap-2 mt-1">
                      <a 
                        href={`tel:${hotel.phone.replace(/\s+/g, '')}`}
                        className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-stone-900 text-white text-[10px] tracking-wider uppercase font-sans font-semibold border border-stone-900 hover:bg-stone-800 transition-colors cursor-pointer"
                      >
                        <PhoneIcon className="w-3 h-3" />
                        <span>致電酒店</span>
                      </a>
                      
                      <button 
                        onClick={() => openMaps(`${hotel.hotelEnglishName} ${hotel.city}`)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#f4f2ec] text-stone-850 text-[10px] tracking-wider uppercase font-sans font-semibold border border-[#dfdbce] hover:bg-[#eae7df] transition-colors cursor-pointer"
                      >
                        <MapPinIcon className="w-3 h-3 text-stone-600" />
                        <span>位置地圖</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. EMERGENCY CONTACTS SUB-PANEL */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-[#fdf2f2] flex items-center justify-center text-red-600 border border-red-100">
                  <AlertIcon className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-sm font-semibold tracking-wide text-stone-900">各國緊急聯絡專線</h3>
              </div>

              <div className="space-y-3">
                {emergencyContacts.map((contact, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-red-50 p-4 shadow-[0_2px_8px_rgba(40,30,20,0.01)] flex flex-col gap-2.5">
                    <div className="text-xs font-serif font-bold text-red-700 flex items-center gap-1">
                      <span>{getFlagEmoji(contact.country)}</span>
                      <span>{contact.country}</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-sans text-stone-600">
                      <div className="bg-stone-50 p-2 rounded-lg border border-[#ece9df]/50">
                        <span className="opacity-60 block">警察局 (Police):</span>
                        <a href={`tel:${contact.police.split(' ')[0]}`} className="font-mono font-bold text-stone-900 mt-0.5 block hover:underline">
                          {contact.police}
                        </a>
                      </div>
                      
                      <div className="bg-stone-50 p-2 rounded-lg border border-[#ece9df]/50">
                        <span className="opacity-60 block">醫療急救 (Medical):</span>
                        <a href={`tel:${contact.medical}`} className="font-mono font-bold text-stone-900 mt-0.5 block hover:underline">
                          {contact.medical}
                        </a>
                      </div>

                      <div className="bg-stone-50 p-2 rounded-lg border border-[#ece9df]/50">
                        <span className="opacity-60 block">道路救援 (Roadside):</span>
                        <span className="font-mono font-bold text-stone-900 mt-0.5 block">
                          {contact.roadside}
                        </span>
                      </div>

                      <div className="bg-stone-50 p-2 rounded-lg border border-[#ece9df]/50">
                        <span className="opacity-60 block">我國外交代表處:</span>
                        <a href={`tel:${contact.embassy.split(' ')[0]}`} className="font-mono font-bold text-stone-900 mt-0.5 block hover:underline text-[9px] truncate">
                          {contact.embassy}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* BOTTOM NATIVE TAB BAR NAVIGATION (Implements standard high-fidelity iOS/Android app experience) */}
        <div className="sticky bottom-0 z-50 bg-[#faf9f6]/95 backdrop-blur-md border-t border-[#e2dfd5] px-6 py-2.5 flex justify-around shadow-[0_-2px_12px_rgba(40,30,20,0.03)]">
          <button
            onClick={() => setActiveTab('itinerary')}
            className={`flex flex-col items-center gap-1 transition-all duration-300 relative cursor-pointer ${
              activeTab === 'itinerary' 
                ? 'text-stone-950 font-medium' 
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <CompassIcon className="w-5 h-5" />
            <span className="text-[10px] font-sans tracking-wide">每日行程</span>
            {activeTab === 'itinerary' && (
              <span className="absolute -bottom-1 w-5 h-0.5 bg-stone-900 rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('tools')}
            className={`flex flex-col items-center gap-1 transition-all duration-300 relative cursor-pointer ${
              activeTab === 'tools' 
                ? 'text-stone-950 font-medium' 
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <SuitcaseIcon className="w-5 h-5" />
            <span className="text-[10px] font-sans tracking-wide">旅行工具箱</span>
            {activeTab === 'tools' && (
              <span className="absolute -bottom-1 w-5 h-0.5 bg-stone-900 rounded-full" />
            )}
          </button>
        </div>

      </div>
    </ErrorBoundary>
  );
}
