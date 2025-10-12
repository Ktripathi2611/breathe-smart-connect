import { useEffect, useState } from "react";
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
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);

  // Get user's current location
  const getUserLocation = () => {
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
  };

  const fetchAQIByCoordinates = async (lat: number, lon: number) => {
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
  };

  const searchLocations = async () => {
    if (!searchQuery.trim()) return;
    
    setSearchLoading(true);
    try {
      // Mock search results - in production, this would query a geocoding API
      const mockResults = [
        { id: "1", name: "Mumbai, India", lat: 19.0760, lon: 72.8777, country: "India" },
        { id: "2", name: "Bangalore, India", lat: 12.9716, lon: 77.5946, country: "India" },
        { id: "3", name: "Kolkata, India", lat: 22.5726, lon: 88.3639, country: "India" },
        { id: "4", name: "Chennai, India", lat: 13.0827, lon: 80.2707, country: "India" },
      ].filter(loc => loc.name.toLowerCase().includes(searchQuery.toLowerCase()));
      
      setSearchResults(mockResults);
    } catch (error) {
      console.error("Error searching locations:", error);
    } finally {
      setSearchLoading(false);
    }
  };

  const addLocationToCompare = async (result: any) => {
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
      city: result.name.split(",")[0],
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
  };

  const removeComparedLocation = (id: string) => {
    setComparedLocations(comparedLocations.filter(loc => loc.id !== id));
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const debounce = setTimeout(() => {
        searchLocations();
      }, 500);
      return () => clearTimeout(debounce);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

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
            
            <div className="flex-1 relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cities to compare (e.g., Mumbai, Bangalore)..."
                  className="pl-10"
                />
              </div>
              
              {searchResults.length > 0 && (
                <Card className="absolute top-full mt-2 w-full z-10 max-h-64 overflow-y-auto">
                  {searchResults.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => addLocationToCompare(result)}
                      className="w-full px-4 py-3 text-left hover:bg-accent/10 transition-colors border-b last:border-b-0"
                    >
                      <div className="font-medium">{result.name}</div>
                      <div className="text-sm text-muted-foreground">{result.country}</div>
                    </button>
                  ))}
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

            {/* Compared Location Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {comparedLocations.map((loc) => (
                <Card key={loc.id} className="p-6 space-y-4 relative">
                  <button
                    onClick={() => removeComparedLocation(loc.id)}
                    className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  
                  <div className="space-y-2">
                    <h4 className="font-bold text-lg">{loc.city}</h4>
                    <Badge className={loc.color}>{loc.level}</Badge>
                  </div>
                  
                  <div className="flex items-center justify-center">
                    <div className={`w-20 h-20 ${loc.color} rounded-full flex items-center justify-center`}>
                      <span className="text-2xl font-bold text-white">{loc.aqi}</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 text-center text-sm">
                    <div>
                      <div className="text-muted-foreground">PM2.5</div>
                      <div className="font-semibold">{loc.pm25}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">PM10</div>
                      <div className="font-semibold">{loc.pm10}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">NO₂</div>
                      <div className="font-semibold">{loc.no2}</div>
                    </div>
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
