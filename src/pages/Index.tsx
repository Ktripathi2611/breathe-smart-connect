import { Hero } from "@/components/Hero";
import { Solution } from "@/components/Solution";
import { AQIDashboard } from "@/components/AQIDashboard";
import { HealthRecommendations } from "@/components/HealthRecommendations";
import { HealthTracker } from "@/components/HealthTracker";
import { Community } from "@/components/Community";
import { Impact } from "@/components/Impact";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/30 to-background pt-16">
      <Hero />
      <Solution />
      <AQIDashboard />
      <HealthRecommendations />
      <HealthTracker />
      <Community />
      <Impact />
    </div>
  );
};

export default Index;
