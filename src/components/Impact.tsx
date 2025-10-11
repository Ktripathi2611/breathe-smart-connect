import { Target, Globe, Clock, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const goals = [
  {
    icon: Target,
    metric: "3 UN Goals",
    description: "Aligned with Good Health, Sustainable Cities, and Climate Action",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Globe,
    metric: "100% Free Access",
    description: "No barriers to critical air quality information for everyone",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Clock,
    metric: "24/7 Availability",
    description: "Real-time monitoring anytime, anywhere you need it",
    color: "from-purple-500 to-pink-500",
  },
];

export const Impact = () => {
  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Creating Lasting Impact
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our commitment goes beyond technology — we're building a healthier future for all
          </p>
        </div>

        {/* Impact Goals */}
        <div className="grid md:grid-cols-3 gap-8">
          {goals.map((goal, index) => (
            <Card
              key={goal.metric}
              className="glass-card p-8 space-y-6 hover-lift border-0 text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${goal.color} flex items-center justify-center mx-auto shadow-xl`}>
                <goal.icon className="h-10 w-10 text-white" />
              </div>
              
              <div className="space-y-3">
                <div className="text-3xl font-bold text-primary">{goal.metric}</div>
                <p className="text-muted-foreground leading-relaxed">
                  {goal.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="glass-card rounded-3xl p-12 md:p-16 space-y-8 text-center">
          <Heart className="h-20 w-20 text-primary mx-auto animate-pulse-glow" />
          
          <div className="space-y-6 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground">
              Together, We Breathe Easier
            </h3>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              We can raise awareness, protect health, and build a community-driven movement for cleaner air. 
              CleanAir Care combines real data, public awareness, and practical health solutions into one 
              accessible platform — empowering individuals and communities to breathe easier and live healthier.
            </p>

            <div className="pt-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/20">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-medium">Live Now • Monitoring Your Air Quality</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="glass-card rounded-2xl p-8 space-y-6">
          <h3 className="text-2xl font-bold text-center">Built with Powerful Technology</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "OpenAQ API for Real-Time Data",
              "React & TypeScript",
              "Tailwind CSS",
              "Chart.js Visualizations",
              "Responsive Design",
              "Cloud Integration Ready",
            ].map((tech) => (
              <div key={tech} className="flex items-center gap-3 p-4 rounded-xl bg-card/50 hover:bg-card transition-colors">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm">{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="text-center space-y-6 pt-8">
          <p className="text-xl text-muted-foreground">
            Ready to take control of your air quality and health?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#solution"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all hover:scale-105 shadow-lg"
            >
              Get Started
            </a>
            <a
              href="#solution"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary/10 transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
