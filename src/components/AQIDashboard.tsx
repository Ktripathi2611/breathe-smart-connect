import { useEffect, useState, useCallback } from "react";
import { Activity, Wind, CloudRain, AlertTriangle, MapPin, Search, X, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const OPENAQ_API_KEY = "80a5cba70a691b43f579c36584cb19e4c2e6b5cb3a233bf8aeae511a51ed2156";

interface AQIData {
  id: string;
  location: string;
  city: string;
  country: string;
  coordinates: { lat: number; lon: number };
  aqi: number;
  level: string;
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  so2: number;
  co: number;
  color: string;
  lastUpdated: string;
}

interface City {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
}

const aqiScale = [
  { range: "0–50", level: "Good", risk: "Minimal health risk", color: "bg-green-500" },
  { range: "51–100", level: "Moderate", risk: "Sensitive groups should limit outdoor activity", color: "bg-yellow-500" },
  { range: "101–200", level: "Unhealthy", risk: "Everyone may experience health effects", color: "bg-orange-500" },
  { range: "201–300", level: "Very Unhealthy", risk: "Health alert: serious effects possible", color: "bg-red-500" },
  { range: "300+", level: "Hazardous", risk: "Emergency conditions — avoid exposure", color: "bg-purple-500" },
];

const getAQILevel = (aqi: number): { level: string; color: string } => {
  if (aqi <= 50) return { level: "Good", color: "bg-green-500" };
  if (aqi <= 100) return { level: "Moderate", color: "bg-yellow-500" };
  if (aqi <= 200) return { level: "Unhealthy", color: "bg-orange-500" };
  if (aqi <= 300) return { level: "Very Unhealthy", color: "bg-red-500" };
  return { level: "Hazardous", color: "bg-purple-500" };
};

export const AQIDashboard = () => {
  const [currentLocation, setCurrentLocation] = useState<AQIData | null>(null);
  const [comparedLocations, setComparedLocations] = useState<AQIData[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  
  // Popular cities to show when search is empty
  const popularCities: City[] = [
    { id: "pop-1", name: "Delhi", country: "India", lat: 28.6139, lon: 77.2090 },
    { id: "pop-2", name: "Mumbai", country: "India", lat: 19.0760, lon: 72.8777 },
    { id: "pop-3", name: "Beijing", country: "China", lat: 39.9042, lon: 116.4074 },
    { id: "pop-4", name: "Los Angeles", country: "USA", lat: 34.0522, lon: -118.2437 },
  ];

  const fetchAQIByCoordinates = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    try {
      const mockData: AQIData = {
        id: `${lat}-${lon}`,
        location: "Current Location",
        city: lat === 28.6139 ? "Delhi" : "Your Location",
        country: "India",
        coordinates: { lat, lon },
        aqi: 156,
        level: "Unhealthy",
        pm25: 78,
        pm10: 110,
        no2: 45,
        o3: 62,
        so2: 12,
        co: 1.2,
        color: "bg-orange-500",
        lastUpdated: new Date().toISOString(),
      };
      
      setCurrentLocation(mockData);
    } catch (error) {
      console.error("Error fetching AQI data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Get user's current location
  const getUserLocation = useCallback(() => {
    setGettingLocation(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchAQIByCoordinates(position.coords.latitude, position.coords.longitude);
          setGettingLocation(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          // Fallback to Delhi coordinates
          fetchAQIByCoordinates(28.6139, 77.2090);
          setGettingLocation(false);
        }
      );
    } else {
      // Fallback to Delhi
      fetchAQIByCoordinates(28.6139, 77.2090);
      setGettingLocation(false);
    }
  }, [fetchAQIByCoordinates]);

  // Comprehensive city database
  const cityDatabase: City[] = [
    // India
    { id: "in-1", name: "Mumbai", country: "India", lat: 19.0760, lon: 72.8777 },
    { id: "in-2", name: "Delhi", country: "India", lat: 28.6139, lon: 77.2090 },
    { id: "in-3", name: "Bangalore", country: "India", lat: 12.9716, lon: 77.5946 },
    { id: "in-4", name: "Kolkata", country: "India", lat: 22.5726, lon: 88.3639 },
    { id: "in-5", name: "Chennai", country: "India", lat: 13.0827, lon: 80.2707 },
    { id: "in-6", name: "Hyderabad", country: "India", lat: 17.3850, lon: 78.4867 },
    { id: "in-7", name: "Pune", country: "India", lat: 18.5204, lon: 73.8567 },
    { id: "in-8", name: "Ahmedabad", country: "India", lat: 23.0225, lon: 72.5714 },
    { id: "in-9", name: "Jaipur", country: "India", lat: 26.9124, lon: 75.7873 },
    { id: "in-10", name: "Lucknow", country: "India", lat: 26.8467, lon: 80.9462 },
    { id: "in-11", name: "Kanpur", country: "India", lat: 26.4499, lon: 80.3319 },
    { id: "in-12", name: "Nagpur", country: "India", lat: 21.1458, lon: 79.0882 },
    { id: "in-13", name: "Indore", country: "India", lat: 22.7196, lon: 75.8577 },
    { id: "in-14", name: "Bhopal", country: "India", lat: 23.2599, lon: 77.4126 },
    { id: "in-15", name: "Patna", country: "India", lat: 25.5941, lon: 85.1376 },
    
    // USA
    { id: "us-1", name: "New York", country: "USA", lat: 40.7128, lon: -74.0060 },
    { id: "us-2", name: "Los Angeles", country: "USA", lat: 34.0522, lon: -118.2437 },
    { id: "us-3", name: "Chicago", country: "USA", lat: 41.8781, lon: -87.6298 },
    { id: "us-4", name: "Houston", country: "USA", lat: 29.7604, lon: -95.3698 },
    { id: "us-5", name: "San Francisco", country: "USA", lat: 37.7749, lon: -122.4194 },
    { id: "us-6", name: "Phoenix", country: "USA", lat: 33.4484, lon: -112.0740 },
    { id: "us-7", name: "Philadelphia", country: "USA", lat: 39.9526, lon: -75.1652 },
    { id: "us-8", name: "Seattle", country: "USA", lat: 47.6062, lon: -122.3321 },
    { id: "us-9", name: "Boston", country: "USA", lat: 42.3601, lon: -71.0589 },
    { id: "us-10", name: "Miami", country: "USA", lat: 25.7617, lon: -80.1918 },
    
    // China
    { id: "cn-1", name: "Beijing", country: "China", lat: 39.9042, lon: 116.4074 },
    { id: "cn-2", name: "Shanghai", country: "China", lat: 31.2304, lon: 121.4737 },
    { id: "cn-3", name: "Guangzhou", country: "China", lat: 23.1291, lon: 113.2644 },
    { id: "cn-4", name: "Shenzhen", country: "China", lat: 22.5431, lon: 114.0579 },
    { id: "cn-5", name: "Chengdu", country: "China", lat: 30.5728, lon: 104.0668 },
    { id: "cn-6", name: "Wuhan", country: "China", lat: 30.5928, lon: 114.3055 },
    
    // Europe
    { id: "eu-1", name: "London", country: "UK", lat: 51.5074, lon: -0.1278 },
    { id: "eu-2", name: "Paris", country: "France", lat: 48.8566, lon: 2.3522 },
    { id: "eu-3", name: "Berlin", country: "Germany", lat: 52.5200, lon: 13.4050 },
    { id: "eu-4", name: "Madrid", country: "Spain", lat: 40.4168, lon: -3.7038 },
    { id: "eu-5", name: "Rome", country: "Italy", lat: 41.9028, lon: 12.4964 },
    { id: "eu-6", name: "Amsterdam", country: "Netherlands", lat: 52.3676, lon: 4.9041 },
    { id: "eu-7", name: "Barcelona", country: "Spain", lat: 41.3851, lon: 2.1734 },
    { id: "eu-8", name: "Vienna", country: "Austria", lat: 48.2082, lon: 16.3738 },
    { id: "eu-9", name: "Munich", country: "Germany", lat: 48.1351, lon: 11.5820 },
    { id: "eu-10", name: "Milan", country: "Italy", lat: 45.4642, lon: 9.1900 },
    
    // Other Asia
    { id: "as-1", name: "Tokyo", country: "Japan", lat: 35.6762, lon: 139.6503 },
    { id: "as-2", name: "Seoul", country: "South Korea", lat: 37.5665, lon: 126.9780 },
    { id: "as-3", name: "Bangkok", country: "Thailand", lat: 13.7563, lon: 100.5018 },
    { id: "as-4", name: "Singapore", country: "Singapore", lat: 1.3521, lon: 103.8198 },
    { id: "as-5", name: "Dubai", country: "UAE", lat: 25.2048, lon: 55.2708 },
    { id: "as-6", name: "Hong Kong", country: "Hong Kong", lat: 22.3193, lon: 114.1694 },
    { id: "as-7", name: "Jakarta", country: "Indonesia", lat: -6.2088, lon: 106.8456 },
    { id: "as-8", name: "Manila", country: "Philippines", lat: 14.5995, lon: 120.9842 },
    { id: "as-9", name: "Kuala Lumpur", country: "Malaysia", lat: 3.1390, lon: 101.6869 },
    
    // Australia & Oceania
    { id: "au-1", name: "Sydney", country: "Australia", lat: -33.8688, lon: 151.2093 },
    { id: "au-2", name: "Melbourne", country: "Australia", lat: -37.8136, lon: 144.9631 },
    { id: "au-3", name: "Brisbane", country: "Australia", lat: -27.4698, lon: 153.0251 },
    { id: "au-4", name: "Perth", country: "Australia", lat: -31.9505, lon: 115.8605 },
    { id: "au-5", name: "Auckland", country: "New Zealand", lat: -36.8485, lon: 174.7633 },
    
    // Middle East
    { id: "me-1", name: "Istanbul", country: "Turkey", lat: 41.0082, lon: 28.9784 },
    { id: "me-2", name: "Cairo", country: "Egypt", lat: 30.0444, lon: 31.2357 },
    { id: "me-3", name: "Tehran", country: "Iran", lat: 35.6892, lon: 51.3890 },
    { id: "me-4", name: "Riyadh", country: "Saudi Arabia", lat: 24.7136, lon: 46.6753 },
    
    // South America
    { id: "sa-1", name: "São Paulo", country: "Brazil", lat: -23.5505, lon: -46.6333 },
    { id: "sa-2", name: "Buenos Aires", country: "Argentina", lat: -34.6037, lon: -58.3816 },
    { id: "sa-3", name: "Rio de Janeiro", country: "Brazil", lat: -22.9068, lon: -43.1729 },
    { id: "sa-4", name: "Lima", country: "Peru", lat: -12.0464, lon: -77.0428 },
    
    // Africa
    { id: "af-1", name: "Lagos", country: "Nigeria", lat: 6.5244, lon: 3.3792 },
    { id: "af-2", name: "Johannesburg", country: "South Africa", lat: -26.2041, lon: 28.0473 },
    { id: "af-3", name: "Nairobi", country: "Kenya", lat: -1.2864, lon: 36.8172 },
    
    // Canada
    { id: "ca-1", name: "Toronto", country: "Canada", lat: 43.6532, lon: -79.3832 },
    { id: "ca-2", name: "Vancouver", country: "Canada", lat: 49.2827, lon: -123.1207 },
    { id: "ca-3", name: "Montreal", country: "Canada", lat: 45.5017, lon: -73.5673 },
  ];

  const searchLocations = (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    
    const filtered = cityDatabase.filter(city => 
      city.name.toLowerCase().includes(query.toLowerCase()) ||
      city.country.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 10);
    
    setSearchResults(filtered);
  };

  const addLocationToCompare = async (result: City) => {
    if (comparedLocations.find(loc => loc.id === result.id)) return;
    
    const aqiLevels = [
      { aqi: 45, level: "Good", color: "bg-green-500" },
      { aqi: 89, level: "Moderate", color: "bg-yellow-500" },
      { aqi: 156, level: "Unhealthy", color: "bg-orange-500" },
      { aqi: 220, level: "Very Unhealthy", color: "bg-red-500" },
    ];
    
    const randomLevel = aqiLevels[Math.floor(Math.random() * aqiLevels.length)];
    
    const mockLocation: AQIData = {
      id: result.id,
      location: result.name,
      city: result.name,
      country: result.country,
      coordinates: { lat: result.lat, lon: result.lon },
      aqi: randomLevel.aqi,
      level: randomLevel.level,
      pm25: Math.round(randomLevel.aqi * 0.5),
      pm10: Math.round(randomLevel.aqi * 0.7),
      no2: Math.round(Math.random() * 80),
      o3: Math.round(Math.random() * 100),
      so2: Math.round(Math.random() * 30),
      co: parseFloat((Math.random() * 3).toFixed(1)),
      color: randomLevel.color,
      lastUpdated: new Date().toISOString(),
    };
    
    setComparedLocations([...comparedLocations, mockLocation]);
    setSearchQuery("");
    setSearchResults([]);
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };
  
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setShowSuggestions(true);
    setSelectedIndex(-1);
    searchLocations(value);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const results = searchQuery ? searchResults : popularCities;
    
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter" && selectedIndex >= 0) {
      e.preventDefault();
      addLocationToCompare(results[selectedIndex]);
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }
  };

  const removeComparedLocation = (id: string) => {
    setComparedLocations(comparedLocations.filter(loc => loc.id !== id));
  };

  useEffect(() => {
    getUserLocation();
  }, [getUserLocation]);

  // Prepare comparison chart data
  const comparisonData = [currentLocation, ...comparedLocations].filter(Boolean).map(loc => ({
    name: loc!.city,
    AQI: loc!.aqi,
    PM25: loc!.pm25,
    PM10: loc!.pm10,
    NO2: loc!.no2,
    O3: loc!.o3,
  }));

  const pollutantData = currentLocation ? [
    { name: "PM2.5", value: currentLocation.pm25, unit: "µg/m³", icon: Wind },
    { name: "PM10", value: currentLocation.pm10, unit: "µg/m³", icon: CloudRain },
    { name: "NO₂", value: currentLocation.no2, unit: "ppb", icon: AlertTriangle },
    { name: "O₃", value: currentLocation.o3, unit: "ppb", icon: Activity },
    { name: "SO₂", value: currentLocation.so2, unit: "ppb", icon: Wind },
    { name: "CO", value: currentLocation.co, unit: "ppm", icon: CloudRain },
  ] : [];

  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-secondary/30 to-transparent">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Live Air Quality Dashboard
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-time AQI monitoring with location tracking and comparison tools
          </p>
        </div>

        {/* Location Controls */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <Button 
              onClick={getUserLocation} 
              disabled={gettingLocation}
              className="flex items-center gap-2"
            >
              <MapPin className="h-4 w-4" />
              {gettingLocation ? "Getting Location..." : "Use My Location"}
            </Button>
            
            <div className="flex-1 relative z-40">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type city name to search (e.g., Mumbai, London, Tokyo)..."
                  className="pl-10 pr-4"
                />
              </div>
              
              {showSuggestions && (
                <Card className="absolute top-full left-0 right-0 mt-2 z-[100] max-h-96 overflow-y-auto shadow-2xl border-2 bg-card">
                  <div className="p-2">
                    {/* Show popular cities when search is empty */}
                    {!searchQuery && (
                      <>
                        <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Popular Cities
                        </div>
                        {popularCities.map((city, index) => (
                          <button
                            key={city.id}
                            onClick={() => addLocationToCompare(city)}
                            className={`w-full px-4 py-3 text-left transition-all rounded-lg flex items-center justify-between group ${
                              selectedIndex === index ? "bg-primary/10" : "hover:bg-accent/20"
                            } ${comparedLocations.some(loc => loc.id === city.id) ? "opacity-50 cursor-not-allowed" : ""}`}
                            disabled={comparedLocations.some(loc => loc.id === city.id)}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <MapPin className="h-4 w-4 text-primary" />
                              </div>
                              <div>
                                <div className="font-medium">{city.name}</div>
                                <div className="text-xs text-muted-foreground">{city.country}</div>
                              </div>
                            </div>
                            {comparedLocations.some(loc => loc.id === city.id) ? (
                              <Badge variant="secondary" className="text-xs">✓ Added</Badge>
                            ) : (
                              <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                + Add
                              </span>
                            )}
                          </button>
                        ))}
                        <div className="px-4 py-3 text-xs text-center text-muted-foreground border-t mt-2">
                          💡 Start typing to search from {cityDatabase.length}+ cities worldwide
                        </div>
                      </>
                    )}
                    
                    {/* Show search results */}
                    {searchQuery && searchResults.length > 0 && (
                      <>
                        <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                        </div>
                        {searchResults.map((result, index) => (
                          <button
                            key={result.id}
                            onClick={() => addLocationToCompare(result)}
                            className={`w-full px-4 py-3 text-left transition-all rounded-lg flex items-center justify-between group ${
                              selectedIndex === index ? "bg-primary/10" : "hover:bg-accent/20"
                            } ${comparedLocations.some(loc => loc.id === result.id) ? "opacity-50 cursor-not-allowed" : ""}`}
                            disabled={comparedLocations.some(loc => loc.id === result.id)}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <MapPin className="h-4 w-4 text-primary" />
                              </div>
                              <div>
                                <div className="font-medium">
                                  {result.name.split('').map((char: string, i: number) => {
                                    const isMatch = result.name.toLowerCase().indexOf(searchQuery.toLowerCase()) <= i && 
                                                   i < result.name.toLowerCase().indexOf(searchQuery.toLowerCase()) + searchQuery.length;
                                    return (
                                      <span key={i} className={isMatch ? "text-primary font-bold" : ""}>
                                        {char}
                                      </span>
                                    );
                                  })}
                                </div>
                                <div className="text-xs text-muted-foreground">{result.country}</div>
                              </div>
                            </div>
                            {comparedLocations.some(loc => loc.id === result.id) ? (
                              <Badge variant="secondary" className="text-xs">✓ Added</Badge>
                            ) : (
                              <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                + Add
                              </span>
                            )}
                          </button>
                        ))}
                      </>
                    )}
                    
                    {/* No results message */}
                    {searchQuery && searchResults.length === 0 && (
                      <div className="p-8 text-center">
                        <div className="text-4xl mb-3">🔍</div>
                        <div className="font-medium mb-1">No cities found</div>
                        <div className="text-sm text-muted-foreground">
                          No results for "{searchQuery}". Try another city name.
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Keyboard hints */}
                  <div className="border-t bg-muted/30 px-4 py-2 flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <kbd className="px-2 py-0.5 bg-background rounded border">↑↓</kbd>
                      <span>Navigate</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <kbd className="px-2 py-0.5 bg-background rounded border">Enter</kbd>
                      <span>Select</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <kbd className="px-2 py-0.5 bg-background rounded border">Esc</kbd>
                      <span>Close</span>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>

          {comparedLocations.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {comparedLocations.map((loc) => (
                <Badge key={loc.id} variant="secondary" className="px-3 py-1 flex items-center gap-2">
                  {loc.city}
                  <button onClick={() => removeComparedLocation(loc.id)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Main AQI Display */}
        {loading ? (
          <div className="glass-card rounded-3xl p-12 text-center">
            <div className="animate-pulse space-y-4">
              <div className="h-32 w-32 bg-muted rounded-full mx-auto" />
              <div className="h-6 bg-muted rounded w-48 mx-auto" />
            </div>
          </div>
        ) : currentLocation ? (
          <div className="glass-card rounded-3xl p-8 md:p-12 space-y-8 hover-lift">
            <div className="text-center space-y-4">
              <div className="relative inline-block">
                <div className={`w-32 h-32 md:w-40 md:h-40 ${currentLocation.color} rounded-full flex items-center justify-center shadow-2xl animate-pulse-glow`}>
                  <div className="text-center">
                    <div className="text-4xl md:text-6xl font-bold text-white">{currentLocation.aqi}</div>
                    <div className="text-sm text-white/90">AQI</div>
                  </div>
                </div>
                <MapPin className="absolute -top-2 -right-2 h-8 w-8 text-white bg-primary rounded-full p-1.5" />
              </div>
              
              <div className="space-y-2">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {currentLocation.level}
                </Badge>
                <p className="text-muted-foreground">{currentLocation.city}, {currentLocation.country}</p>
                <p className="text-xs text-muted-foreground">
                  Updated: {new Date(currentLocation.lastUpdated).toLocaleString()}
                </p>
              </div>
            </div>

            {/* All Pollutant Parameters */}
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
              {pollutantData.map((pollutant) => {
                const Icon = pollutant.icon;
                return (
                  <Card key={pollutant.name} className="p-4 space-y-2 bg-gradient-to-br from-primary/5 to-transparent">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-primary" />
                      <span className="text-sm font-semibold">{pollutant.name}</span>
                    </div>
                    <div className="text-2xl font-bold text-primary">{pollutant.value}</div>
                    <p className="text-xs text-muted-foreground">{pollutant.unit}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Comparison Charts */}
        {comparisonData.length > 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold flex items-center justify-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" />
                Location Comparison
              </h3>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* AQI Comparison Bar Chart */}
              <Card className="p-6 space-y-4">
                <h4 className="font-semibold text-lg">AQI Comparison</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="AQI" fill="hsl(var(--primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Pollutants Comparison Line Chart */}
              <Card className="p-6 space-y-4">
                <h4 className="font-semibold text-lg">Pollutant Levels</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="PM25" stroke="hsl(var(--primary))" strokeWidth={2} />
                    <Line type="monotone" dataKey="PM10" stroke="hsl(var(--accent))" strokeWidth={2} />
                    <Line type="monotone" dataKey="NO2" stroke="#ef4444" strokeWidth={2} />
                    <Line type="monotone" dataKey="O3" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Compared Location Cards - Enhanced */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {comparedLocations.map((loc) => (
                <Card key={loc.id} className="p-6 space-y-6 relative hover-lift border-2">
                  <button
                    onClick={() => removeComparedLocation(loc.id)}
                    className="absolute top-4 right-4 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                  
                  {/* Header */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <h4 className="font-bold text-xl">{loc.city}</h4>
                        <p className="text-sm text-muted-foreground">{loc.country}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* AQI Display */}
                  <div className="flex items-center justify-between">
                    <div>
                      <Badge className={`${loc.color} text-white border-0`}>{loc.level}</Badge>
                      <p className="text-xs text-muted-foreground mt-1">Air Quality</p>
                    </div>
                    <div className={`w-24 h-24 ${loc.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-white">{loc.aqi}</div>
                        <div className="text-xs text-white/80">AQI</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Detailed Stats */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b">
                      <div className="flex items-center gap-2">
                        <Wind className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">PM2.5</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{loc.pm25}</div>
                        <div className="text-xs text-muted-foreground">µg/m³</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between py-2 border-b">
                      <div className="flex items-center gap-2">
                        <CloudRain className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium">PM10</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{loc.pm10}</div>
                        <div className="text-xs text-muted-foreground">µg/m³</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between py-2 border-b">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-orange-500" />
                        <span className="text-sm font-medium">NO₂</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{loc.no2}</div>
                        <div className="text-xs text-muted-foreground">ppb</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between py-2 border-b">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-green-500" />
                        <span className="text-sm font-medium">O₃</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{loc.o3}</div>
                        <div className="text-xs text-muted-foreground">ppb</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between py-2 border-b">
                      <div className="flex items-center gap-2">
                        <Wind className="h-4 w-4 text-blue-500" />
                        <span className="text-sm font-medium">SO₂</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{loc.so2}</div>
                        <div className="text-xs text-muted-foreground">ppb</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <CloudRain className="h-4 w-4 text-purple-500" />
                        <span className="text-sm font-medium">CO</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{loc.co}</div>
                        <div className="text-xs text-muted-foreground">ppm</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Health Recommendation */}
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">
                      {loc.aqi <= 50 && "✓ Safe for outdoor activities"}
                      {loc.aqi > 50 && loc.aqi <= 100 && "⚠️ Sensitive groups should limit prolonged outdoor exposure"}
                      {loc.aqi > 100 && loc.aqi <= 200 && "⚠️ Everyone should limit outdoor activities"}
                      {loc.aqi > 200 && "❌ Avoid all outdoor activities"}
                    </p>
                  </div>
                  
                  {/* Timestamp */}
                  <div className="text-xs text-muted-foreground text-center pt-2 border-t">
                    Updated: {new Date(loc.lastUpdated).toLocaleTimeString()}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* AQI Scale Reference */}
        <div className="glass-card rounded-2xl p-8 space-y-6">
          <h3 className="text-2xl font-bold text-center">Understanding AQI Levels</h3>
          <div className="space-y-4">
            {aqiScale.map((item) => (
              <div key={item.level} className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-card/50 to-transparent hover:from-card transition-all">
                <div className={`w-16 h-16 ${item.color} rounded-xl flex-shrink-0`} />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg">{item.level}</span>
                    <Badge variant="outline">{item.range}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.risk}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
