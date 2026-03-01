import { useState, useEffect } from "react";
import { Calendar, Plus, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { Database } from "@/integrations/supabase/types";
import { User } from "@supabase/supabase-js";
import { toast } from "sonner";
import { format } from "date-fns";

type HealthLogEntry = Database['public']['Tables']['health_logs']['Row'];

const symptoms = [
  { id: "cough", label: "Cough" },
  { id: "fatigue", label: "Fatigue" },
  { id: "headache", label: "Headache" },
  { id: "breathing", label: "Breathing Difficulty" },
  { id: "eye", label: "Eye Irritation" },
  { id: "throat", label: "Throat Irritation" },
];

const HealthLog = () => {
  const [logs, setLogs] = useState<HealthLogEntry[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    checkUser();
    fetchLogs();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
  };

  const fetchLogs = async () => {
    const { data, error } = await supabase
      .from("health_logs")
      .select("*")
      .order("date", { ascending: false })
      .limit(30);

    if (error) {
      console.error("Error fetching logs:", error);
    } else {
      setLogs(data || []);
    }
  };

  const saveLog = async () => {
    if (!user) {
      toast.error("Please sign in to log symptoms");
      return;
    }

    if (selectedSymptoms.length === 0) {
      toast.error("Please select at least one symptom");
      return;
    }

    const symptomsObj = selectedSymptoms.reduce((acc, symptom) => {
      acc[symptom] = true;
      return acc;
    }, {} as Record<string, boolean>);

    const { error } = await supabase.from("health_logs").insert({
      user_id: user.id,
      symptoms: symptomsObj,
      notes,
      date: new Date().toISOString().split("T")[0],
    });

    if (error) {
      toast.error("Failed to save log");
      console.error(error);
    } else {
      toast.success("Health log saved!");
      setSelectedSymptoms([]);
      setNotes("");
      setIsOpen(false);
      fetchLogs();
    }
  };

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptomId)
        ? prev.filter((id) => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const symptomCounts = symptoms.map((symptom) => ({
    ...symptom,
    count: logs.filter((log) => log.symptoms?.[symptom.id]).length,
  }));

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2 animate-fade-up">
            <div className="flex items-center gap-3">
              <Calendar className="h-10 w-10 text-primary" />
              <h1 className="text-4xl font-bold">Health Log</h1>
            </div>
            <p className="text-muted-foreground">Track your symptoms and identify patterns</p>
          </div>

          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                Log Symptoms
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Log Today's Symptoms</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label>Select Symptoms:</Label>
                  {symptoms.map((symptom) => (
                    <div key={symptom.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={symptom.id}
                        checked={selectedSymptoms.includes(symptom.id)}
                        onCheckedChange={() => toggleSymptom(symptom.id)}
                      />
                      <Label htmlFor={symptom.id} className="cursor-pointer">
                        {symptom.label}
                      </Label>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any additional details about your symptoms..."
                  />
                </div>

                <Button onClick={saveLog} className="w-full">
                  Save Log
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Symptom Statistics */}
        <Card className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">30-Day Symptom Overview</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {symptomCounts.map((symptom) => (
              <div key={symptom.id} className="p-4 rounded-lg bg-secondary text-center space-y-1">
                <div className="text-3xl font-bold text-primary">{symptom.count}</div>
                <div className="text-sm text-muted-foreground">{symptom.label}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Logs */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Recent Entries</h2>
          {logs.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">
                No health logs yet. Start tracking your symptoms to identify patterns.
              </p>
            </Card>
          ) : (
            <div className="grid gap-4">
              {logs.slice(0, 10).map((log) => (
                <Card key={log.id} className="p-4 hover-lift">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="font-semibold">
                        {format(new Date(log.date), "MMMM d, yyyy")}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {Object.keys(log.symptoms || {}).map((symptomId) => {
                          const symptom = symptoms.find((s) => s.id === symptomId);
                          return symptom ? (
                            <span
                              key={symptomId}
                              className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs"
                            >
                              {symptom.label}
                            </span>
                          ) : null;
                        })}
                      </div>
                      {log.notes && (
                        <p className="text-sm text-muted-foreground">{log.notes}</p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HealthLog;
