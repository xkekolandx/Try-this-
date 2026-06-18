import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudFog, 
  CloudLightning, 
  RotateCw, 
  Shirt, 
  Thermometer, 
  Calendar,
  Compass,
  AlertCircle
} from 'lucide-react';

export interface LocationWeatherConfig {
  id: string;
  name: string;
  chineseName: string;
  lat: number;
  lon: number;
  country: string;
}

export const CITIES_WEATHER_MAPPING: LocationWeatherConfig[] = [
  { id: 'london', name: 'London', chineseName: '倫敦', lat: 51.5074, lon: -0.1278, country: '英國 United Kingdom' },
  { id: 'colchester', name: 'Colchester', chineseName: '科爾切斯特', lat: 51.8882, lon: 0.9012, country: '英國 United Kingdom' },
  { id: 'dubrovnik', name: 'Dubrovnik', chineseName: '杜布羅夫尼克', lat: 42.6507, lon: 18.0944, country: '克羅埃西亞 Croatia' },
  { id: 'split', name: 'Split', chineseName: '斯普利特', lat: 43.5081, lon: 16.4403, country: '克羅埃西亞 Croatia' },
  { id: 'plitvice', name: 'Plitvice', chineseName: '十六湖', lat: 44.8808, lon: 15.6171, country: '克羅埃西亞 Croatia' },
  { id: 'vienna', name: 'Vienna', chineseName: '維也納', lat: 48.2082, lon: 16.3738, country: '奧地利 Austria' },
  { id: 'cesky_krumlov', name: 'Cesky Krumlov', chineseName: '庫倫洛夫', lat: 48.8127, lon: 14.3140, country: '捷克 Czech Republic' },
  { id: 'prague', name: 'Prague', chineseName: '布拉格', lat: 50.0755, lon: 14.4378, country: '捷克 Czech Republic' },
  { id: 'edinburgh', name: 'Edinburgh', chineseName: '愛丁堡', lat: 55.9533, lon: -3.1883, country: '蘇格蘭 Scotland (UK)' },
  { id: 'highlands', name: 'Highlands', chineseName: '高地', lat: 57.4778, lon: -4.2247, country: '蘇格蘭 Scotland (UK)' }
];

export const getCityConfigByLocationName = (locationName: string): LocationWeatherConfig | undefined => {
  const norm = locationName.toLowerCase();
  return CITIES_WEATHER_MAPPING.find(c => 
    norm.includes(c.name.toLowerCase()) || norm.includes(c.chineseName.toLowerCase())
  );
};

export const getWmoInterpretation = (code: number): { desc: string; icon: string; className: string } => {
  switch (code) {
    case 0:
      return { desc: '晴朗無雲 Sunny', icon: 'sunny', className: 'text-amber-600 bg-amber-500/10 border-amber-500/20' };
    case 1:
    case 2:
      return { desc: '晴間多雲 Partly Cloudy', icon: 'partly_cloudy', className: 'text-amber-700 bg-amber-50 border-amber-200/50' };
    case 3:
      return { desc: '多雲陰天 Overcast', icon: 'cloudy', className: 'text-stone-600 bg-stone-100 border-stone-200' };
    case 45:
    case 48:
      return { desc: '大霧瀰漫 Foggy', icon: 'foggy', className: 'text-teal-600 bg-teal-50 border-teal-200' };
    case 51:
    case 53:
    case 55:
      return { desc: '毛毛細雨 Drizzle', icon: 'rainy', className: 'text-blue-500 bg-blue-50 border-blue-200' };
    case 56:
    case 57:
      return { desc: '凍毛細雨 Freezing Drizzle', icon: 'rainy', className: 'text-cyan-500 bg-cyan-50 border-cyan-200' };
    case 61:
    case 63:
      return { desc: '短暫小雨 Light Rain', icon: 'rainy', className: 'text-blue-500 bg-blue-50 border-blue-200' };
    case 65:
      return { desc: '大雨頃盆 Heavy Rain', icon: 'rainy', className: 'text-blue-700 bg-blue-100 border-blue-300' };
    case 66:
    case 67:
      return { desc: '寒冷凍雨 Freezing Rain', icon: 'rainy', className: 'text-cyan-600 bg-cyan-50 border-cyan-200' };
    case 71:
    case 73:
    case 75:
    case 77:
      return { desc: '飄雪大雪 Snowfall', icon: 'snowy', className: 'text-indigo-500 bg-indigo-50 border-indigo-200' };
    case 80:
    case 81:
    case 82:
      return { desc: '短暫陣雨 Showers', icon: 'rainy', className: 'text-blue-500 bg-blue-50 border-blue-100' };
    case 85:
    case 86:
      return { desc: '短暫陣雪 Snow Showers', icon: 'snowy', className: 'text-indigo-600 bg-indigo-50 border-indigo-150' };
    case 95:
    case 96:
    case 99:
      return { desc: '雷雨交加 Thunderstorm', icon: 'thunderstorm', className: 'text-amber-800 bg-amber-50 border-amber-200' };
    default:
      return { desc: '日常舒適 Cloudy', icon: 'cloudy', className: 'text-stone-600 bg-stone-50 border-stone-200' };
  }
};

export function WeatherIcon({ iconType, className = "w-5 h-5" }: { iconType: string; className?: string }) {
  switch (iconType) {
    case 'sunny':
      return <Sun className={`${className} text-amber-500 animate-spin-slow`} />;
    case 'partly_cloudy':
      return <Sun className={`${className} text-amber-500`} />;
    case 'cloudy':
      return <Cloud className={`${className} text-stone-500`} />;
    case 'rainy':
      return <CloudRain className={`${className} text-blue-500`} />;
    case 'snowy':
      return <CloudSnow className={`${className} text-indigo-400`} />;
    case 'foggy':
      return <CloudFog className={`${className} text-stone-400`} />;
    case 'thunderstorm':
      return <CloudLightning className={`${className} text-amber-700`} />;
    default:
      return <Cloud className={`${className} text-stone-500`} />;
  }
}

// Custom clothing suggestion builder helper
export const generateClothingSuggestion = (temp: number, code: number): string[] => {
  const suggestions: string[] = [];

  // Base suggestions by temperature range
  if (temp < 10) {
    suggestions.push("🧣 氣溫極低，請穿著發熱衣、防寒厚羽絨衣，並配戴圍巾、毛帽與暖手套。");
    suggestions.push("👖 挑選高防風防寒刷毛長褲，鞋內搭配保暖棉襪。");
  } else if (temp >= 10 && temp < 15) {
    suggestions.push("🧥 氣候偏涼，建議穿厚毛衣或大衣外套，並適度搭配發衣套保暖。");
    suggestions.push("🧣 適逢早晚降温，可攜帶一件圍巾或輕便風夾克作機動防護。");
  } else if (temp >= 15 && temp < 21) {
    suggestions.push("👕 溫度極為舒適，採洋蔥式穿法最保險：內穿長袖或短恤，外搭帥氣針織衫、風衣或輕皮夾克。");
    suggestions.push("👟 適合長途健行的好季節！建議穿著具良好包覆、透氣耐走的厚底運動鞋。");
  } else if (temp >= 21 && temp < 26) {
    suggestions.push("👚 天氣溫暖宜人，可輕鬆穿搭純棉 T 恤、休閒襯衫或透氣寬褲。");
    suggestions.push("🧥 但早晚仍易有高原或海風溫差，背包內請隨時預備一件超輕量薄防風罩。");
  } else {
    suggestions.push("🔆 天氣較夏日酷熱，建議著輕盈吸濕排汗吸熱的短袖、短褲或連身裙。");
    suggestions.push("🕶️ 陽光偏強，請塗好防曬乳並自備抗UV太陽眼鏡與遮陽竹編帽。");
  }

  // Code-specific warnings (rain/wind/snow)
  const isRain = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code);
  const isSnow = [71, 73, 75, 77, 85, 86].includes(code);
  const isFog = [45, 48].includes(code);

  if (isRain) {
    suggestions.push("☂️ 當前有雨，請務必攜帶防風面料雨直傘、或身穿具備 DWR 防水性能的外套。");
  } else if (isSnow) {
    suggestions.push("❄️ 目的地降雪，地面極易滑倒，請穿加厚鋸齒防滑深齒雪靴。");
  } else if (isFog) {
    suggestions.push("🌫️ 空中水氣重且伴隨霧氣，能見度稍降，外出宜選鮮豔色彩衣服。");
  }

  return suggestions;
};

interface WeatherState {
  currentTemp: number;
  weatherCode: number;
  weatherDesc: string;
  windSpeed: number;
  humidity: number;
  forecast: {
    date: string;
    dayOfWeek: string;
    tempMax: number;
    tempMin: number;
    weatherCode: number;
    desc: string;
  }[];
}

export function LiveWeatherCard() {
  const [selectedCityId, setSelectedCityId] = useState<string>('london');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherState | null>(null);

  const selectedCity = CITIES_WEATHER_MAPPING.find(c => c.id === selectedCityId) || CITIES_WEATHER_MAPPING[0];

  const fetchWeather = async (city: LocationWeatherConfig) => {
    setLoading(true);
    setError(null);
    try {
      // Use Open-Meteo free API to query current & daily metrics
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("即時天氣 API 伺服器忙碌中，請稍後再試");
      }
      
      const data = await res.json();
      
      if (!data.current_weather || !data.daily) {
        throw new Error("無法解析目標城市的氣象數據結構");
      }

      const current = data.current_weather;
      const daily = data.daily;

      // Generate 3 days of forecast (ignoring today or starting tomorrow)
      const dayNames = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"];
      const forecastList = [];

      // Open-Meteo current returns date, we slice daily indexes starting tomorrow (index 1 to 3)
      for (let i = 1; i <= 3; i++) {
        if (daily.time[i]) {
          const dateObj = new Date(daily.time[i]);
          const month = dateObj.getMonth() + 1;
          const dateNum = dateObj.getDate();
          const dayWeek = dayNames[dateObj.getDay()];
          const fCode = daily.weathercode[i];

          forecastList.push({
            date: `${month}/${dateNum}`,
            dayOfWeek: dayWeek,
            tempMax: Math.round(daily.temperature_2m_max[i]),
            tempMin: Math.round(daily.temperature_2m_min[i]),
            weatherCode: fCode,
            desc: getWmoInterpretation(fCode).desc.split(' ')[0]
          });
        }
      }

      setWeatherData({
        currentTemp: Math.round(current.temperature),
        weatherCode: current.weathercode,
        weatherDesc: getWmoInterpretation(current.weathercode).desc,
        windSpeed: current.windspeed,
        humidity: 65, // Static approximation as open-meteo doesn't return keyless relative_humidity quickly unless detailed query
        forecast: forecastList
      });
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "網路連線異常，無法擷取目的地實時氣象。");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedCity);
  }, [selectedCityId]);

  const interpretation = weatherData ? getWmoInterpretation(weatherData.weatherCode) : null;
  const clothingTips = weatherData ? generateClothingSuggestion(weatherData.currentTemp, weatherData.weatherCode) : [];

  return (
    <div className="bg-white rounded-3xl border border-[#ece9df] p-5 shadow-[0_6px_20px_rgba(40,30,20,0.02)] flex flex-col gap-4">
      
      {/* Title with live flash effect */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
          <h3 className="font-serif text-sm font-semibold tracking-wide text-stone-900">即時目的天氣與穿著建議</h3>
        </div>
        
        {/* Quick Refresh */}
        <button 
          onClick={() => fetchWeather(selectedCity)} 
          disabled={loading}
          className="p-1 px-2.5 rounded-lg border border-stone-100 hover:bg-stone-50 text-[10px] text-stone-500 flex items-center gap-1 cursor-pointer transition-all disabled:opacity-40"
        >
          <RotateCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          <span>刷新</span>
        </button>
      </div>

      {/* Select Box styled according to the clean Sand theme */}
      <div className="relative">
        <label className="text-[10px] font-mono text-stone-400 block mb-1.5 uppercase tracking-wider">選擇您要查詢的目的地</label>
        <select 
          value={selectedCityId}
          onChange={(e) => setSelectedCityId(e.target.value)}
          className="w-full h-10 px-3 bg-[#faf9f6] text-stone-850 font-serif text-xs rounded-xl border border-[#dfdbce] focus:outline-none focus:ring-1 focus:ring-stone-900 appearance-none bg-no-repeat cursor-pointer"
          style={{
            backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2344403c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
            backgroundPosition: 'right 12px center',
            backgroundSize: '14px'
          }}
        >
          {CITIES_WEATHER_MAPPING.map(city => (
            <option key={city.id} value={city.id}>
              {city.chineseName} {city.name} ({city.country.split(' ')[0]})
            </option>
          ))}
        </select>
      </div>

      {/* Main card stage */}
      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center gap-2">
          <RotateCw className="w-5 h-5 text-stone-300 animate-spin" />
          <span className="text-[10px] font-mono text-stone-400">正在空中同步當地實時衛星雲圖...</span>
        </div>
      ) : error ? (
        <div className="bg-red-50/50 border border-red-100 rounded-2xl p-4 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-xs font-semibold text-red-800 leading-tight">即時氣象服務連線稍有延遲</h4>
            <p className="text-[10px] text-stone-500 mt-1 leading-snug">
              這可能是由於跨國網路短暫壅塞。目前目的地仍可使用行程所載靜態氣壓，請檢查您的网絡並按上方「刷新」重試。
            </p>
          </div>
        </div>
      ) : weatherData ? (
        <div className="space-y-4">
          
          {/* Current weather presentation block */}
          <div className="bg-[#fcfbf9] border border-[#ece9df] rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] bg-stone-150 px-2 py-0.5 rounded text-stone-500 font-mono inline-block">
                  {selectedCity.name} · {selectedCity.lat.toFixed(2)}°N, {selectedCity.lon.toFixed(2)}°E
                </span>
                <h4 className="font-serif text-base font-bold text-stone-900 mt-1">{selectedCity.chineseName} 即時現況</h4>
              </div>
              
              <div className="flex items-center gap-1 text-stone-400 font-mono text-[9px]">
                <Compass className="w-3.5 h-3.5" />
                <span>現正同步</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3">
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-4xl font-extrabold tracking-tighter text-stone-950">{weatherData.currentTemp}°</span>
                <span className="text-xs text-stone-400 font-mono">Celsius</span>
              </div>

              <div className="flex items-center gap-2.5 bg-stone-100/50 border border-stone-200/40 p-2 px-3 rounded-xl">
                <WeatherIcon iconType={interpretation?.icon || 'cloudy'} className="w-6 h-6" />
                <div className="text-right">
                  <div className="text-xs font-bold text-stone-900">{interpretation?.desc.split(' ')[0]}</div>
                  <div className="text-[10px] text-stone-400 font-mono mt-0.5">Wind: {weatherData.windSpeed} km/h</div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Days forecast */}
          <div>
            <div className="flex items-center gap-1.5 mb-2 px-1">
              <Calendar className="w-3.5 h-3.5 text-stone-400" />
              <h5 className="text-[10px] font-mono uppercase tracking-wider text-stone-400">未來 3 天天氣預報</h5>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {weatherData.forecast.map((fc, index) => {
                const fcInterpretation = getWmoInterpretation(fc.weatherCode);
                return (
                  <div key={index} className="bg-white border border-[#ece9df] rounded-xl p-2.5 text-center flex flex-col items-center">
                    <span className="text-[10px] font-mono text-stone-400 block">{fc.date} ({fc.dayOfWeek})</span>
                    <div className="my-1.5">
                      <WeatherIcon iconType={fcInterpretation.icon} className="w-5 h-5 mx-auto" />
                    </div>
                    <span className="text-[10px] font-semibold text-stone-800 block truncate max-w-full">{fc.desc}</span>
                    <span className="text-[10px] font-mono text-stone-500 mt-1 font-semibold">{fc.tempMin}° / {fc.tempMax}°</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clothing Suggestions */}
          <div className="border-t border-stone-100 pt-3.5">
            <div className="flex items-center gap-1.5 mb-2 px-1">
              <Shirt className="w-4 h-4 text-stone-600" />
              <h5 className="text-[11px] font-serif font-bold text-stone-900">衣著裝備攜帶與穿搭建議</h5>
            </div>

            <div className="bg-[#fcfbf9] border border-[#ece9df] rounded-2xl p-3.5 space-y-2">
              {clothingTips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-1.5 text-xs text-stone-700 leading-relaxed font-sans">
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      ) : null}
    </div>
  );
}

// Inline live weather badge for the current active day location
export function LiveWeatherInlineBadge({ locationName }: { locationName: string }) {
  const [liveTemp, setLiveTemp] = useState<number | null>(null);
  const [liveDesc, setLiveDesc] = useState<string | null>(null);
  const [liveCode, setLiveCode] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const config = getCityConfigByLocationName(locationName);
    if (!config) {
      setLiveTemp(null);
      setLiveDesc(null);
      return;
    }

    let isMounted = true;
    const fetchLive = async () => {
      setLoading(true);
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${config.lat}&longitude=${config.lon}&current_weather=true`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          if (data.current_weather && isMounted) {
            setLiveTemp(Math.round(data.current_weather.temperature));
            setLiveCode(data.current_weather.weathercode);
            setLiveDesc(getWmoInterpretation(data.current_weather.weathercode).desc.split(' ')[0]);
          }
        }
      } catch (e) {
        console.error("Failed to inline fetch weather", e);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchLive();

    return () => {
      isMounted = false;
    };
  }, [locationName]);

  if (!liveTemp || !liveDesc) return null;

  return (
    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 rounded-full border border-emerald-100 text-emerald-700 text-[10px] font-mono shadow-[0_1px_2px_rgba(40,150,80,0.02)] transition-all animate-fade-in">
      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
      <span className="font-bold">LIVE: {liveTemp}°C</span>
      <span className="opacity-40">|</span>
      <span className="font-medium text-[9px]">{liveDesc}</span>
    </div>
  );
}
