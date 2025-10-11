import { useState } from "react";
import { Wind, Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const exercises = [
  {
    id: "box",
    name: "Box Breathing",
    description: "Calming technique used by Navy SEALs",
    steps: ["Inhale (4s)", "Hold (4s)", "Exhale (4s)", "Hold (4s)"],
    duration: 16,
    benefits: "Reduces stress, improves focus, enhances lung capacity",
  },
  {
    id: "478",
    name: "4-7-8 Breathing",
    description: "Natural tranquilizer for the nervous system",
    steps: ["Inhale (4s)", "Hold (7s)", "Exhale (8s)"],
    duration: 19,
    benefits: "Promotes relaxation, helps with sleep, reduces anxiety",
  },
  {
    id: "deep",
    name: "Deep Belly Breathing",
    description: "Diaphragmatic breathing for relaxation",
    steps: ["Slow Inhale (5s)", "Slow Exhale (5s)"],
    duration: 10,
    benefits: "Lowers blood pressure, reduces stress, increases oxygen",
  },
];

const BreathingExercises = () => {
  const [activeExercise, setActiveExercise] = useState(exercises[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);

  const startExercise = () => {
    if (isPlaying) {
      if (timer) clearInterval(timer);
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);
    let step = 0;
    const interval = setInterval(() => {
      step = (step + 1) % activeExercise.steps.length;
      setCurrentStep(step);
    }, (activeExercise.duration / activeExercise.steps.length) * 1000);
    setTimer(interval);
  };

  const resetExercise = () => {
    if (timer) clearInterval(timer);
    setIsPlaying(false);
    setCurrentStep(0);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <div className="flex items-center justify-center gap-3">
            <Wind className="h-10 w-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Breathing Exercises</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Strengthen your lungs and improve respiratory health with guided exercises
          </p>
        </div>

        {/* Exercise Selector */}
        <Tabs defaultValue="box" className="w-full" onValueChange={(value) => {
          resetExercise();
          setActiveExercise(exercises.find((e) => e.id === value) || exercises[0]);
        }}>
          <TabsList className="grid w-full grid-cols-3">
            {exercises.map((exercise) => (
              <TabsTrigger key={exercise.id} value={exercise.id}>
                {exercise.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {exercises.map((exercise) => (
            <TabsContent key={exercise.id} value={exercise.id} className="space-y-6">
              <Card className="glass-card p-8 space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-bold">{exercise.name}</h2>
                  <p className="text-muted-foreground">{exercise.description}</p>
                </div>

                {/* Breathing Circle */}
                <div className="flex items-center justify-center py-12">
                  <div
                    className={`relative w-64 h-64 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center transition-all duration-1000 ${
                      isPlaying ? "scale-110 animate-pulse-glow" : "scale-100"
                    }`}
                  >
                    <div className="text-center text-white">
                      <div className="text-4xl font-bold mb-2">
                        {isPlaying ? exercise.steps[currentStep] : "Ready"}
                      </div>
                      <div className="text-sm opacity-80">
                        {isPlaying ? "Follow the rhythm" : "Press play to start"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex justify-center gap-4">
                  <Button
                    onClick={startExercise}
                    size="lg"
                    className="bg-primary hover:bg-primary/90"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="mr-2 h-5 w-5" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-5 w-5" />
                        Start
                      </>
                    )}
                  </Button>
                  <Button onClick={resetExercise} size="lg" variant="outline">
                    <RotateCcw className="mr-2 h-5 w-5" />
                    Reset
                  </Button>
                </div>

                {/* Exercise Steps */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {exercise.steps.map((step, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        isPlaying && currentStep === index
                          ? "border-primary bg-primary/10 scale-105"
                          : "border-border"
                      }`}
                    >
                      <div className="text-2xl font-bold mb-1">{index + 1}</div>
                      <div className="text-sm">{step}</div>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                <div className="p-6 rounded-xl bg-accent/10 border border-accent/20">
                  <h3 className="font-semibold mb-2">Benefits:</h3>
                  <p className="text-sm text-muted-foreground">{exercise.benefits}</p>
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* General Tips */}
        <Card className="glass-card p-8 space-y-4">
          <h3 className="text-2xl font-bold text-center">Breathing Tips</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-3xl text-center">🧘</div>
              <h4 className="font-semibold text-center">Posture</h4>
              <p className="text-sm text-muted-foreground text-center">
                Sit or lie comfortably with your back straight
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl text-center">⏰</div>
              <h4 className="font-semibold text-center">Practice Daily</h4>
              <p className="text-sm text-muted-foreground text-center">
                5-10 minutes daily for best results
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl text-center">🌡️</div>
              <h4 className="font-semibold text-center">Environment</h4>
              <p className="text-sm text-muted-foreground text-center">
                Choose a quiet, well-ventilated space
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BreathingExercises;
