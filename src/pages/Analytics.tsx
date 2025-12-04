import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { BarChart3, TrendingUp, Droplets, Recycle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Analytics = () => {
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState<any[]>([]);
  const [totalWaste, setTotalWaste] = useState(0);
  const [avgWaterQuality, setAvgWaterQuality] = useState(0);

  useEffect(() => {
    checkAuth();
    fetchAnalytics();
  }, []);

  const checkAuth = async () => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated !== 'true') {
      navigate("/auth");
    }
  };

  const fetchAnalytics = async () => {
    const mockData = [
      { id: 1, date: '2024-01-01', total_waste_collected: 45.5, water_quality_index: 72, waste_type_data: {plastic: 25, metal: 8, organic: 10, other: 2.5} },
      { id: 2, date: '2024-01-02', total_waste_collected: 52.3, water_quality_index: 68, waste_type_data: {plastic: 30, metal: 9, organic: 11, other: 2.3} },
      { id: 3, date: '2024-01-03', total_waste_collected: 38.7, water_quality_index: 75, waste_type_data: {plastic: 20, metal: 7, organic: 9, other: 2.7} },
      { id: 4, date: '2024-01-04', total_waste_collected: 61.2, water_quality_index: 65, waste_type_data: {plastic: 35, metal: 11, organic: 13, other: 2.2} },
      { id: 5, date: '2024-01-05', total_waste_collected: 48.9, water_quality_index: 70, waste_type_data: {plastic: 28, metal: 8, organic: 10, other: 2.9} },
      { id: 6, date: '2024-01-06', total_waste_collected: 55.4, water_quality_index: 73, waste_type_data: {plastic: 32, metal: 9, organic: 12, other: 2.4} },
      { id: 7, date: '2024-01-07', total_waste_collected: 42.1, water_quality_index: 78, waste_type_data: {plastic: 24, metal: 7, organic: 9, other: 2.1} },
    ];
    
    setAnalytics(mockData);
    const total = mockData.reduce((sum, item) => sum + Number(item.total_waste_collected), 0);
    setTotalWaste(total);
    
    const avgQuality = mockData.reduce((sum, item) => sum + item.water_quality_index, 0) / mockData.length;
    setAvgWaterQuality(Math.round(avgQuality));
  };

  const latestData = analytics[analytics.length - 1];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Analytics
          </h1>
          <p className="text-muted-foreground">Data insights and environmental metrics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Waste Collected</CardTitle>
                <Recycle className="w-4 h-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{totalWaste.toFixed(1)} kg</div>
              <p className="text-xs text-muted-foreground mt-1">Last 7 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Water Quality Index</CardTitle>
                <Droplets className="w-4 h-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{avgWaterQuality}/100</div>
              <p className="text-xs text-muted-foreground mt-1">Average rating</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Today's Collection</CardTitle>
                <TrendingUp className="w-4 h-4 text-secondary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">
                {latestData?.total_waste_collected || 0} kg
              </div>
              <p className="text-xs text-muted-foreground mt-1">Current day</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Reports</CardTitle>
                <BarChart3 className="w-4 h-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{analytics.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Data points</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Water Quality Trend</CardTitle>
              <CardDescription>Daily water quality index over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analytics.map((item, index) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="text-sm text-muted-foreground w-24">
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                    <div className="flex-1">
                      <div className="h-8 bg-muted rounded-lg overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-secondary transition-all"
                          style={{ width: `${item.water_quality_index}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-sm font-medium w-12 text-right">
                      {item.water_quality_index}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Waste Type Distribution</CardTitle>
              <CardDescription>Latest collection breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              {latestData?.waste_type_data && (
                <div className="space-y-4">
                  {Object.entries(latestData.waste_type_data as Record<string, number>).map(([type, amount]) => (
                    <div key={type} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium capitalize">{type}</span>
                        <span className="text-sm text-muted-foreground">{amount} kg</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            type === 'plastic' ? 'bg-destructive' :
                            type === 'metal' ? 'bg-accent' :
                            type === 'organic' ? 'bg-secondary' :
                            'bg-primary'
                          }`}
                          style={{
                            width: `${(Number(amount) / Number(latestData.total_waste_collected)) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Analytics;