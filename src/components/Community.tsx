import { MapPin, AlertCircle, BookOpen, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: AlertCircle,
    name: "Report Issues",
    description: "Share pollution problems like garbage burning or traffic smoke with your community",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: MapPin,
    name: "View Local Impact",
    description: "See community reports on an interactive map to understand local air quality patterns",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: BookOpen,
    name: "Learn Together",
    description: "Access articles and resources on eco-friendly practices and air quality improvement",
    color: "from-green-500 to-emerald-500",
  },
];

export const Community = () => {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Community-Powered Change
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Together we're stronger. Join a community committed to cleaner air and healthier living.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.name}
              className="p-8 space-y-6 hover-lift bg-gradient-to-br from-card to-card/50 border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg`}>
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl font-bold">{feature.name}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Community Stats & CTA */}
        <div className="glass-card rounded-3xl p-8 md:p-12 space-y-8">
          <div className="text-center space-y-4">
            <Users className="h-16 w-16 text-primary mx-auto" />
            <h3 className="text-3xl font-bold">Join Our Growing Community</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Be part of a movement that's making real change. Share your experiences, learn from others, and contribute to a cleaner, healthier future.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 py-8">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">1000+</div>
              <div className="text-muted-foreground">Community Reports</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">50+</div>
              <div className="text-muted-foreground">Cities Covered</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold text-primary">24/7</div>
              <div className="text-muted-foreground">Real-Time Updates</div>
            </div>
          </div>

          <div className="flex justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              Join the Community
            </Button>
          </div>
        </div>

        {/* Eco Tips Preview */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-3">
              <div className="text-4xl">🌱</div>
              <h4 className="font-semibold text-lg">Plant More Trees</h4>
            </div>
            <p className="text-muted-foreground">
              Trees act as natural air filters. A single tree can absorb up to 48 pounds of CO₂ per year.
            </p>
          </Card>

          <Card className="p-6 space-y-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-3">
              <div className="text-4xl">🚴</div>
              <h4 className="font-semibold text-lg">Use Public Transport</h4>
            </div>
            <p className="text-muted-foreground">
              Reduce vehicle emissions by choosing bikes, public transit, or carpooling whenever possible.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};
