import { FileText, Wrench, Home, Wind } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Guides = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <div className="flex items-center justify-center gap-3">
            <FileText className="h-10 w-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Guides & Resources</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Practical guides to improve indoor air quality and protect your health
          </p>
        </div>

        {/* Guides Tabs */}
        <Tabs defaultValue="diy" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="diy">
              <Wrench className="h-4 w-4 mr-2" />
              DIY Purifiers
            </TabsTrigger>
            <TabsTrigger value="indoor">
              <Home className="h-4 w-4 mr-2" />
              Indoor Tips
            </TabsTrigger>
            <TabsTrigger value="outdoor">
              <Wind className="h-4 w-4 mr-2" />
              Outdoor Safety
            </TabsTrigger>
          </TabsList>

          <TabsContent value="diy" className="space-y-6">
            <Card className="glass-card p-8 space-y-6">
              <h2 className="text-3xl font-bold">DIY Air Purifiers</h2>

              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">Box Fan Filter (Corsi-Rosenthal Box)</h3>
                  <p className="text-muted-foreground">Cost: $70-100 | Effectiveness: High</p>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-primary">1</span>
                      </div>
                      <p>Purchase 4-5 MERV 13 filters (20x20 inches) and one box fan (20x20 inches)</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-primary">2</span>
                      </div>
                      <p>Arrange filters in a cube shape with arrows pointing inward</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-primary">3</span>
                      </div>
                      <p>Seal edges with duct tape for airtight connections</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-primary">4</span>
                      </div>
                      <p>Place box fan on top, facing outward, and secure with tape</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-primary">5</span>
                      </div>
                      <p>Run continuously in rooms with poor air quality</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                    <p className="text-sm"><strong>Pro Tip:</strong> Replace filters every 3-6 months depending on air quality</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">Activated Charcoal Filter</h3>
                  <p className="text-muted-foreground">Cost: $20-40 | Effectiveness: Medium</p>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-primary">1</span>
                      </div>
                      <p>Get activated charcoal/carbon granules (2-3 pounds)</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-primary">2</span>
                      </div>
                      <p>Place in breathable fabric bags or mesh containers</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-primary">3</span>
                      </div>
                      <p>Position near windows, doors, or pollution sources</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm font-bold text-primary">4</span>
                      </div>
                      <p>Recharge in sunlight monthly or replace every 2-3 months</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="indoor" className="space-y-6">
            <Card className="glass-card p-8 space-y-6">
              <h2 className="text-3xl font-bold">Indoor Air Quality Tips</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-primary">Ventilation</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Open windows during low pollution hours (early morning)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Use exhaust fans while cooking</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Install window screens to filter outdoor air</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-primary">Humidity Control</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Maintain 30-50% humidity levels</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Use dehumidifiers in damp areas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Fix water leaks promptly to prevent mold</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-primary">Cleaning Practices</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Vacuum with HEPA filter weekly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Wash bedding in hot water weekly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Use non-toxic cleaning products</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-primary">Source Control</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Avoid smoking indoors</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Limit use of air fresheners and candles</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>Choose low-VOC paints and furniture</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="outdoor" className="space-y-6">
            <Card className="glass-card p-8 space-y-6">
              <h2 className="text-3xl font-bold">Outdoor Air Quality Safety</h2>

              <div className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-xl border-2 border-green-200 bg-green-50 dark:bg-green-950/20">
                    <h3 className="text-lg font-bold mb-3">Good (0-50)</h3>
                    <ul className="space-y-2 text-sm">
                      <li>✓ Safe for all outdoor activities</li>
                      <li>✓ Enjoy fresh air freely</li>
                      <li>✓ No special precautions needed</li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-xl border-2 border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20">
                    <h3 className="text-lg font-bold mb-3">Moderate (51-100)</h3>
                    <ul className="space-y-2 text-sm">
                      <li>✓ Generally safe for most people</li>
                      <li>⚠ Sensitive groups limit prolonged outdoor exertion</li>
                      <li>✓ Monitor symptoms if sensitive</li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-xl border-2 border-orange-200 bg-orange-50 dark:bg-orange-950/20">
                    <h3 className="text-lg font-bold mb-3">Unhealthy (101-200)</h3>
                    <ul className="space-y-2 text-sm">
                      <li>⚠ Reduce prolonged outdoor activities</li>
                      <li>⚠ Wear N95 mask if going out</li>
                      <li>⚠ Keep outdoor exercise light and brief</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">General Protection Guidelines</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-secondary">
                      <h4 className="font-semibold mb-2">✓ Do</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Check AQI before outdoor activities</li>
                        <li>• Plan outdoor exercise early morning</li>
                        <li>• Stay hydrated to help flush toxins</li>
                        <li>• Keep N95 masks handy</li>
                        <li>• Use air purifiers at home</li>
                      </ul>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary">
                      <h4 className="font-semibold mb-2">✗ Don't</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Exercise outdoors during high pollution</li>
                        <li>• Ignore breathing difficulties</li>
                        <li>• Keep windows open in polluted conditions</li>
                        <li>• Neglect air purifier filter changes</li>
                        <li>• Burn waste materials</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Guides;
