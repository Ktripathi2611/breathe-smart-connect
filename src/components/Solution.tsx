import { BarChart3, Users, Heart, Stethoscope } from "lucide-react";

const features = [
  {
    icon: BarChart3,
    name: "Live Monitoring",
    description: "Real-time AQI tracking with color-coded alerts",
    delay: "0ms",
  },
  {
    icon: Users,
    name: "Community Action",
    description: "Report issues and share eco-friendly practices",
    delay: "100ms",
  },
  {
    icon: Heart,
    name: "Health Guidance",
    description: "Personalized cures and precautions based on pollution levels",
    delay: "200ms",
  },
  {
    icon: Stethoscope,
    name: "Wellness Tools",
    description: "Symptom tracking and daily health reminders",
    delay: "300ms",
  },
];

export const Solution = () => {
  return (
    <section id="solution" className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Our Solution: A Complete Wellness Ecosystem
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            CleanAir Care is a comprehensive web platform that monitors real-time air quality while empowering users with preventive health measures, awareness resources, and community engagement tools to reduce exposure and improve overall well-being.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="glass-card rounded-2xl p-6 space-y-4 hover-lift group"
              style={{ animationDelay: feature.delay }}
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">{feature.name}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
