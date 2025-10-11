import { Shield, AlertCircle, Home, Leaf } from "lucide-react";
import { Card } from "@/components/ui/card";

const recommendations = [
  {
    aqi: "0–50",
    level: "Good",
    action: "Keep windows open and enjoy outdoor activities",
    icon: Leaf,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50 dark:bg-green-950/20",
  },
  {
    aqi: "51–100",
    level: "Moderate",
    action: "Use indoor plants like Snake Plant and Aloe Vera to purify air",
    icon: Home,
    color: "from-yellow-500 to-amber-500",
    bgColor: "bg-yellow-50 dark:bg-yellow-950/20",
  },
  {
    aqi: "101–200",
    level: "Unhealthy",
    action: "Drink warm water with honey, limit outdoor time",
    icon: Shield,
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50 dark:bg-orange-950/20",
  },
  {
    aqi: "201–300",
    level: "Very Unhealthy",
    action: "Avoid outdoor activity, wear N95 mask if necessary",
    icon: AlertCircle,
    color: "from-red-500 to-rose-500",
    bgColor: "bg-red-50 dark:bg-red-950/20",
  },
  {
    aqi: "300+",
    level: "Hazardous",
    action: "Use purifier continuously, consult doctor if breathing issues",
    icon: AlertCircle,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
  },
];

export const HealthRecommendations = () => {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Smart Health Recommendations
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Personalized actions automatically provided based on current AQI levels
          </p>
        </div>

        {/* Recommendations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec, index) => (
            <Card
              key={rec.level}
              className={`${rec.bgColor} p-6 space-y-4 hover-lift border-0`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${rec.color} flex items-center justify-center shadow-lg`}>
                  <rec.icon className="h-7 w-7 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-muted-foreground">AQI</div>
                  <div className="text-lg font-bold">{rec.aqi}</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-bold">{rec.level}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {rec.action}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Tips Card */}
        <div className="glass-card rounded-2xl p-8 md:p-12 space-y-6">
          <h3 className="text-2xl font-bold text-center">General Air Quality Tips</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="space-y-3">
              <div className="text-4xl">🌿</div>
              <h4 className="font-semibold">Indoor Plants</h4>
              <p className="text-sm text-muted-foreground">
                Snake plants and Aloe Vera naturally purify indoor air
              </p>
            </div>
            <div className="space-y-3">
              <div className="text-4xl">💧</div>
              <h4 className="font-semibold">Stay Hydrated</h4>
              <p className="text-sm text-muted-foreground">
                Drink warm water with honey to soothe respiratory tract
              </p>
            </div>
            <div className="space-y-3">
              <div className="text-4xl">🧘</div>
              <h4 className="font-semibold">Breathing Exercises</h4>
              <p className="text-sm text-muted-foreground">
                Practice deep breathing to strengthen lung capacity
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
