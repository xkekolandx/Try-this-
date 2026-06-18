export interface Attraction {
  id: string;
  name: string;
  englishName: string;
  timeSlot: string; // e.g., '09:00 - 11:30' or 'Lunch' or '14:00 - 16:30'
  tags: string[]; // e.g., ['必訪景點', '攝影熱點']
  description: string; // 150-200 words deep guidebook detail
  imageUrl: string;
  googleMapsQuery: string; // Query for searching on Google Maps
}

export interface DayItinerary {
  dayNumber: number;
  dateStr: string; // e.g., '06/18'
  dayOfWeek: string; // e.g., '週四'
  location: string; // e.g., '倫敦 London'
  region: string; // e.g., '英國 England'
  weather: {
    temp: number;
    icon: string; // 'sunny', 'cloudy', 'rainy', 'windy' etc.
    desc: string; // e.g., '溫和晴朗'
  };
  attractions: Attraction[];
}

export interface FlightInfo {
  id: string;
  carrier: string;
  flightNo: string;
  departure: string;
  arrival: string;
  depTime: string;
  arrTime: string;
  status: string;
}

export interface Accommodation {
  id: string;
  city: string;
  hotelName: string;
  hotelEnglishName: string;
  phone: string;
  address: string;
  dates: string;
}

export interface EmergencyContact {
  country: string;
  police: string;
  medical: string;
  roadside: string;
  embassy: string;
}
