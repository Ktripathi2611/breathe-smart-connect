import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  const scrollToSolution = () => {
    document.getElementById("solution")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 animate-fade-up">
        {/* Logo/Title */}
        <div className="space-y-2">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            CleanAir Care
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light">
            Smart Air Quality & Wellness Web Platform
          </p>
        </div>

        {/* Glass card with main content */}
        <div className="glass-card rounded-3xl p-8 md:p-12 mx-auto max-w-4xl space-y-6 hover-lift">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            The Hidden Threat in Our Cities
          </h2>
          
          <div className="space-y-4 text-lg md:text-xl text-muted-foreground leading-relaxed">
            <p>
              Urban air pollution silently threatens millions daily, especially indoors where we spend most of our time.
            </p>
            <p>
              Most residents remain unaware of poor air quality due to a critical gap: lack of affordable monitoring tools and accessible information about protective measures.
            </p>
            <p className="font-medium text-foreground">
              The consequences are real — respiratory issues, fatigue, and long-term health complications affecting entire communities.
            </p>
          </div>

          <Button 
            onClick={scrollToSolution}
            size="lg"
            className="mt-8 text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Explore Solution
            <ArrowDown className="ml-2 h-5 w-5 animate-bounce" />
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};
