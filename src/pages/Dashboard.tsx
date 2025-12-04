import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { AlertCircle, CheckCircle2, Clock, Upload, Bot, Map, Database } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getEnvironmentStatus } from "@/lib/env-validator";

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState<any[]>([]);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [formData, setFormData] = useState({
    locationLat: "",
    locationLng: "",
    locationName: "",
    wasteType: "",
    description: "",
  });

  useEffect(() => {
    checkAuth();
    fetchReports();
  }, []);

  const checkAuth = async () => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated !== 'true') {
      navigate("/auth");
    }
  };

  const fetchReports = async () => {
    const mockReports = JSON.parse(localStorage.getItem('mockReports') || '[]');
    setReports(mockReports.slice(0, 5));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmDialog(true);
  };

  const confirmSubmit = async () => {
    setShowConfirmDialog(false);
    setLoading(true);

    try {
      const mockUser = localStorage.getItem('mockUser');
      if (!mockUser) {
        toast.error("You must be logged in to submit a report");
        setLoading(false);
        return;
      }
      const user = JSON.parse(mockUser);

      // Validate required fields
      if (!formData.locationLat || !formData.locationLng || !formData.wasteType) {
        toast.error("Please fill in all required fields");
        setLoading(false);
        return;
      }

      // Mock report submission
      const newReport = {
        id: Date.now(),
        user_id: user.id,
        location_lat: parseFloat(formData.locationLat),
        location_lng: parseFloat(formData.locationLng),
        location_name: formData.locationName || null,
        waste_type: formData.wasteType,
        description: formData.description || null,
        status: "pending",
        created_at: new Date().toISOString(),
      };
      
      const existingReports = JSON.parse(localStorage.getItem('mockReports') || '[]');
      existingReports.unshift(newReport);
      localStorage.setItem('mockReports', JSON.stringify(existingReports));
      
      toast.success("Report submitted successfully!");
      setFormData({
        locationLat: "",
        locationLng: "",
        locationName: "",
        wasteType: "",
        description: "",
      });
      fetchReports();
    } catch (error: any) {
      console.error("Unexpected error:", error);
      toast.error("An unexpected error occurred");
    }
    setLoading(false);
  };

  const statusIcons = {
    pending: <Clock className="w-4 h-4 text-accent" />,
    active: <AlertCircle className="w-4 h-4 text-destructive" />,
    completed: <CheckCircle2 className="w-4 h-4 text-secondary" />,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-muted-foreground">Monitor waste reports and system status</p>
        </div>

        <Card className="mb-8 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              System Configuration Status
            </CardTitle>
            <CardDescription>API integrations and feature availability</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(() => {
                const status = getEnvironmentStatus();
                return (
                  <>
                    <div className="flex items-start gap-3 p-3 rounded-lg border">
                      <Bot className={`w-5 h-5 mt-0.5 ${status.chatbotReady ? 'text-secondary' : 'text-muted-foreground'}`} />
                      <div>
                        <div className="font-medium text-sm">AI Chatbot</div>
                        <div className={`text-xs ${status.chatbotReady ? 'text-secondary' : 'text-muted-foreground'}`}>
                          {status.chatbotReady ? '✓ Ready' : '⚠ Setup Required'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg border">
                      <Map className={`w-5 h-5 mt-0.5 ${status.mapReady ? 'text-secondary' : 'text-muted-foreground'}`} />
                      <div>
                        <div className="font-medium text-sm">Google Maps</div>
                        <div className={`text-xs ${status.mapReady ? 'text-secondary' : 'text-muted-foreground'}`}>
                          {status.mapReady ? '✓ Ready' : '⚠ Setup Required'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 rounded-lg border">
                      <Database className={`w-5 h-5 mt-0.5 ${status.databaseReady ? 'text-secondary' : 'text-muted-foreground'}`} />
                      <div>
                        <div className="font-medium text-sm">Database</div>
                        <div className={`text-xs ${status.databaseReady ? 'text-secondary' : 'text-muted-foreground'}`}>
                          {status.databaseReady ? '✓ Ready' : '⚠ Setup Required'}
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {reports.filter(r => r.status === "active").length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">
                {reports.filter(r => r.status === "pending").length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">
                {reports.filter(r => r.status === "completed").length}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Submit Waste Report</CardTitle>
              <CardDescription>Report waste you've spotted in rivers</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="lat">Latitude</Label>
                    <Input
                      id="lat"
                      type="number"
                      step="any"
                      placeholder="40.7128"
                      value={formData.locationLat}
                      onChange={(e) => setFormData({ ...formData, locationLat: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lng">Longitude</Label>
                    <Input
                      id="lng"
                      type="number"
                      step="any"
                      placeholder="-74.0060"
                      value={formData.locationLng}
                      onChange={(e) => setFormData({ ...formData, locationLng: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="locationName">Location Name</Label>
                  <Input
                    id="locationName"
                    placeholder="e.g., Hudson River, Brooklyn Bridge"
                    value={formData.locationName}
                    onChange={(e) => setFormData({ ...formData, locationName: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="wasteType">Waste Type</Label>
                  <Select
                    value={formData.wasteType}
                    onValueChange={(value) => setFormData({ ...formData, wasteType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select waste type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="plastic">Plastic</SelectItem>
                      <SelectItem value="metal">Metal</SelectItem>
                      <SelectItem value="organic">Organic</SelectItem>
                      <SelectItem value="chemical">Chemical</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the waste situation..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  <Upload className="w-4 h-4 mr-2" />
                  {loading ? "Submitting..." : "Submit Report"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>Latest waste reports from the community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reports.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No reports yet</p>
                ) : (
                  reports.map((report) => (
                    <div
                      key={report.id}
                      className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className="mt-1">{statusIcons[report.status as keyof typeof statusIcons]}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium capitalize">{report.waste_type}</h4>
                          <span className="text-xs text-muted-foreground">
                            {new Date(report.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{report.location_name || "Unknown location"}</p>
                        {report.description && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{report.description}</p>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Waste Report Submission</AlertDialogTitle>
              <AlertDialogDescription className="space-y-2">
                <p>Please review your report details:</p>
                <div className="bg-muted p-4 rounded-lg space-y-2 text-sm">
                  <p><strong>Location:</strong> {formData.locationName || "Not specified"}</p>
                  <p><strong>Coordinates:</strong> {formData.locationLat}, {formData.locationLng}</p>
                  <p><strong>Waste Type:</strong> {formData.wasteType}</p>
                  <p><strong>Description:</strong> {formData.description || "None"}</p>
                </div>
                <p className="text-foreground font-medium mt-4">Are you sure you want to submit this report?</p>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={confirmSubmit}>Confirm & Submit</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default Dashboard;