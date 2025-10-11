import { TrendingUp, Calendar, Bell } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Calendar,
    name: "Indoor Health Tracker",
    description: "Log daily symptoms like cough or fatigue to identify patterns linked to pollution exposure",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: TrendingUp,
    name: "Weekly Health Summary",
    description: "Visual charts displaying symptom trends and pollution correlation",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Bell,
    name: "Daily Air Care Tips",
    description: "Randomized wellness tips for breathing exercises and natural remedies",
    color: "from-green-500 to-emerald-500",
  },
];

export const HealthTracker = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Track Your Health, Take Control
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Monitor your wellness journey with intelligent tracking and personalized insights
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.name}
              className="glass-card p-8 space-y-6 hover-lift border-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-xl`}>
                <feature.icon className="h-10 w-10 text-white" />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold">{feature.name}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Sample Tracker Preview */}
        <div className="glass-card rounded-3xl p-8 md:p-12 space-y-8">
          <h3 className="text-2xl font-bold text-center">Your Wellness Dashboard</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Common Symptoms to Track</h4>
              <div className="space-y-3">
                {["Cough", "Fatigue", "Headache", "Breathing Difficulty", "Eye Irritation"].map((symptom) => (
                  <div key={symptom} className="flex items-center gap-3 p-3 rounded-xl bg-card/50 hover:bg-card transition-colors">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>{symptom}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Daily Wellness Reminders</h4>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-transparent border border-primary/20">
                  <div className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <div className="font-medium">Morning Hydration</div>
                      <div className="text-sm text-muted-foreground">Drink warm water with honey</div>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-r from-accent/10 to-transparent border border-accent/20">
                  <div className="flex items-start gap-3">
                    <Bell className="h-5 w-5 text-accent mt-1" />
                    <div>
                      <div className="font-medium">Breathing Exercise</div>
                      <div className="text-sm text-muted-foreground">10 minutes of deep breathing</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
