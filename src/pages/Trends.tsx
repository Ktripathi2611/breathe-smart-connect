import { TrendingUp, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";

const Trends = () => {
  // Mock historical data
  const mockData = [
    { date: "Jan", aqi: 156 },
    { date: "Feb", aqi: 142 },
    { date: "Mar", aqi: 178 },
    { date: "Apr", aqi: 165 },
    { date: "May", aqi: 149 },
    { date: "Jun", aqi: 134 },
    { date: "Jul", aqi: 121 },
  ];

  const maxAQI = Math.max(...mockData.map((d) => d.aqi));

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-up">
          <div className="flex items-center justify-center gap-3">
            <TrendingUp className="h-10 w-10 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold">Historical Trends</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Track air quality changes over time and identify patterns
          </p>
        </div>

        {/* Chart */}
        <Card className="glass-card p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">7-Month AQI Trend</h2>
          </div>

          {/* Simple Bar Chart */}
          <div className="space-y-4">
            {mockData.map((item) => {
              const barWidth = (item.aqi / maxAQI) * 100;
              const color =
                item.aqi <= 50
                  ? "bg-green-500"
                  : item.aqi <= 100
                  ? "bg-yellow-500"
                  : item.aqi <= 200
                  ? "bg-orange-500"
                  : "bg-red-500";

              return (
                <div key={item.date} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{item.date}</span>
                    <span className="text-muted-foreground">AQI: {item.aqi}</span>
                  </div>
                  <div className="h-8 bg-secondary rounded-lg overflow-hidden">
                    <div
                      className={`h-full ${color} transition-all duration-500 flex items-center justify-end px-3`}
                      style={{ width: `${barWidth}%` }}
                    >
                      <span className="text-white text-xs font-bold">{item.aqi}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Insights */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 space-y-3">
            <div className="text-3xl">📊</div>
            <h3 className="font-bold text-lg">Average AQI</h3>
            <div className="text-3xl font-bold text-primary">149</div>
            <p className="text-sm text-muted-foreground">Unhealthy range</p>
          </Card>

          <Card className="p-6 space-y-3">
            <div className="text-3xl">📈</div>
            <h3 className="font-bold text-lg">Best Month</h3>
            <div className="text-2xl font-bold text-green-500">July (121)</div>
            <p className="text-sm text-muted-foreground">Moderate quality</p>
          </Card>

          <Card className="p-6 space-y-3">
            <div className="text-3xl">📉</div>
            <h3 className="font-bold text-lg">Worst Month</h3>
            <div className="text-2xl font-bold text-red-500">March (178)</div>
            <p className="text-sm text-muted-foreground">Unhealthy quality</p>
          </Card>
        </div>

        {/* Analysis */}
        <Card className="glass-card p-8 space-y-4">
          <h3 className="text-2xl font-bold">Key Insights</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <p className="text-muted-foreground">
                Air quality shows improvement trend from March to July, with AQI decreasing by 32%.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <p className="text-muted-foreground">
                Winter months (Jan-Mar) typically show higher pollution levels due to decreased wind dispersion.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <p className="text-muted-foreground">
                Summer months benefit from increased ventilation and natural air circulation.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Trends;
