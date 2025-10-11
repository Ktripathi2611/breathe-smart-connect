import { Leaf, Droplet, Sun, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const plants = [
  {
    name: "Snake Plant",
    scientific: "Sansevieria trifasciata",
    pollutants: ["Formaldehyde", "Benzene", "Toluene"],
    care: "Low water, indirect light",
    benefits: "Releases oxygen at night, very low maintenance",
    icon: "🌿",
    difficulty: "Easy",
  },
  {
    name: "Aloe Vera",
    scientific: "Aloe barbadensis miller",
    pollutants: ["Formaldehyde", "Benzene"],
    care: "Low water, bright indirect light",
    benefits: "Medicinal properties, air purification",
    icon: "🪴",
    difficulty: "Easy",
  },
  {
    name: "Spider Plant",
    scientific: "Chlorophytum comosum",
    pollutants: ["Formaldehyde", "Xylene", "Carbon Monoxide"],
    care: "Moderate water, indirect light",
    benefits: "Very effective air cleaner, safe for pets",
    icon: "🕷️",
    difficulty: "Easy",
  },
  {
    name: "Peace Lily",
    scientific: "Spathiphyllum",
    pollutants: ["Ammonia", "Benzene", "Formaldehyde", "Trichloroethylene"],
    care: "Moderate water, low light",
    benefits: "Beautiful flowers, removes mold spores",
    icon: "🌸",
    difficulty: "Medium",
  },
  {
    name: "Boston Fern",
    scientific: "Nephrolepis exaltata",
    pollutants: ["Formaldehyde", "Xylene"],
    care: "High water, indirect light",
    benefits: "Natural humidifier, excellent air purifier",
    icon: "🌿",
    difficulty: "Medium",
  },
  {
    name: "Rubber Plant",
    scientific: "Ficus elastica",
    pollutants: ["Formaldehyde", "Carbon Monoxide"],
    care: "Low water, bright indirect light",
    benefits: "Large leaves for maximum air cleaning",
    icon: "🌳",
    difficulty: "Easy",
  },
];

const PlantGallery = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <div className="flex items-center justify-center gap-3">
            <Leaf className="h-10 w-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Air-Purifying Plants</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Nature's solution to indoor air pollution. These plants naturally filter toxins and improve air quality.
          </p>
        </div>

        {/* Plant Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map((plant, index) => (
            <Card
              key={plant.name}
              className="p-6 space-y-4 hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-4xl">{plant.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold">{plant.name}</h3>
                      <p className="text-sm text-muted-foreground italic">{plant.scientific}</p>
                    </div>
                  </div>
                </div>
                <Badge variant={plant.difficulty === "Easy" ? "default" : "secondary"}>
                  {plant.difficulty}
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <Shield className="h-4 w-4 text-primary" />
                    <span>Removes Pollutants:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {plant.pollutants.map((pollutant) => (
                      <Badge key={pollutant} variant="outline" className="text-xs">
                        {pollutant}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <Droplet className="h-4 w-4 text-blue-500" />
                    <Sun className="h-4 w-4 text-yellow-500" />
                    <span>Care:</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{plant.care}</p>
                </div>

                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-sm leading-relaxed">{plant.benefits}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Tips Card */}
        <Card className="glass-card p-8 space-y-4">
          <h3 className="text-2xl font-bold text-center">Plant Care Tips</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-3xl text-center">💧</div>
              <h4 className="font-semibold text-center">Watering</h4>
              <p className="text-sm text-muted-foreground text-center">
                Most plants prefer soil that's slightly dry between watering
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl text-center">☀️</div>
              <h4 className="font-semibold text-center">Light</h4>
              <p className="text-sm text-muted-foreground text-center">
                Indirect light is best for most air-purifying plants
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl text-center">🌡️</div>
              <h4 className="font-semibold text-center">Temperature</h4>
              <p className="text-sm text-muted-foreground text-center">
                Keep plants in 65-75°F (18-24°C) for optimal growth
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PlantGallery;
