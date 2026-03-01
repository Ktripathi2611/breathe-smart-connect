import { useState, useEffect } from "react";
import { MapPin, Plus, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { Database } from "@/integrations/supabase/types";
import { User } from "@supabase/supabase-js";
import { toast } from "sonner";
import { format } from "date-fns";

type Report = Database['public']['Tables']['community_reports']['Row'];

const categories = [
  "Garbage Burning",
  "Vehicle Emissions",
  "Industrial Smoke",
  "Construction Dust",
  "Other Pollution",
];

const CommunityReports = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    checkUser();
    fetchReports();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
  };

  const fetchReports = async () => {
    const { data, error } = await supabase
      .from("community_reports")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);

    if (error) {
      console.error("Error fetching reports:", error);
    } else {
      setReports(data || []);
    }
  };

  const submitReport = async () => {
    if (!user) {
      toast.error("Please sign in to submit a report");
      return;
    }

    if (!title || !description || !category) {
      toast.error("Please fill in all required fields");
      return;
    }

    const { error } = await supabase.from("community_reports").insert({
      user_id: user.id,
      title,
      description,
      category,
      location_name: location || null,
      status: "pending",
    });

    if (error) {
      toast.error("Failed to submit report");
      console.error(error);
    } else {
      toast.success("Report submitted successfully!");
      setTitle("");
      setDescription("");
      setCategory("");
      setLocation("");
      setIsOpen(false);
      fetchReports();
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2 animate-fade-up">
            <div className="flex items-center gap-3">
              <MapPin className="h-10 w-10 text-primary" />
              <h1 className="text-4xl font-bold">Community Reports</h1>
            </div>
            <p className="text-muted-foreground">Report pollution issues in your area</p>
          </div>

          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="mr-2 h-4 w-4" />
                Report Issue
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Report Pollution Issue</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Issue Title*</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Brief description of the issue"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category*</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location (Optional)</Label>
                  <Input
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Main Street, Sector 5"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description*</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details about the pollution issue..."
                    rows={4}
                  />
                </div>

                <Button onClick={submitReport} className="w-full">
                  Submit Report
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-4 text-center space-y-1">
            <div className="text-3xl font-bold text-primary">{reports.length}</div>
            <div className="text-sm text-muted-foreground">Total Reports</div>
          </Card>
          {categories.slice(0, 3).map((cat) => (
            <Card key={cat} className="p-4 text-center space-y-1">
              <div className="text-3xl font-bold text-primary">
                {reports.filter((r) => r.category === cat).length}
              </div>
              <div className="text-sm text-muted-foreground">{cat}</div>
            </Card>
          ))}
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Recent Reports</h2>
          {reports.length === 0 ? (
            <Card className="p-12 text-center">
              <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No reports yet. Be the first to report a pollution issue in your area.
              </p>
            </Card>
          ) : (
            <div className="grid gap-4">
              {reports.map((report) => (
                <Card key={report.id} className="p-6 hover-lift">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="text-lg font-bold">{report.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="px-2 py-1 bg-primary/10 text-primary rounded-full">
                            {report.category}
                          </span>
                          {report.location_name && (
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {report.location_name}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {format(new Date(report.created_at), "MMM d, yyyy")}
                      </div>
                    </div>
                    <p className="text-muted-foreground">{report.description}</p>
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

export default CommunityReports;
