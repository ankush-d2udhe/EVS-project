import { useEffect, useState, useRef } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { AlertCircle, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

const MapPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const mapRef = useRef<HTMLDivElement>(null);
  const [reports, setReports] = useState<any[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [apiKeyConfigured, setApiKeyConfigured] = useState(false);

  useEffect(() => {
    checkAuth();
    fetchReports();
    checkAndLoadMap();
  }, []);

  useEffect(() => {
    if (mapLoaded && reports.length > 0) {
      initializeMap();
    }
  }, [mapLoaded, reports]);

  const checkAndLoadMap = () => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey || apiKey === "your-google-maps-api-key-here" || apiKey.length < 10) {
      setApiKeyConfigured(false);
      return;
    }
    setApiKeyConfigured(true);
    loadGoogleMapsScript(apiKey);
  };

  const loadGoogleMapsScript = (apiKey: string) => {
    if (window.google && window.google.maps) {
      setMapLoaded(true);
      return;
    }

    // Remove existing script if any
    const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&callback=initMap`;
    script.async = true;
    script.defer = true;
    
    // Set up global callback
    window.initMap = () => {
      setMapLoaded(true);
    };
    
    script.onerror = () => {
      toast({
        title: "Map Loading Error",
        description: "Failed to load Google Maps. Check your API key and internet connection.",
        variant: "destructive",
      });
      setApiKeyConfigured(false);
    };
    
    document.head.appendChild(script);
  };

  const initializeMap = () => {
    if (!mapRef.current || !window.google || !window.google.maps) return;

    const defaultCenter = reports.length > 0 
      ? { lat: reports[0].location_lat, lng: reports[0].location_lng }
      : { lat: 20.5937, lng: 78.9629 }; // India center

    const map = new window.google.maps.Map(mapRef.current, {
      zoom: 6,
      center: defaultCenter,
      mapTypeControl: true,
      streetViewControl: false,
      fullscreenControl: true,
      zoomControl: true,
      mapTypeId: window.google.maps.MapTypeId.ROADMAP,
    });

    // Add markers for each report
    reports.forEach((report) => {
      const marker = new window.google.maps.Marker({
        position: { lat: report.location_lat, lng: report.location_lng },
        map: map,
        title: report.location_name || "Waste Report",
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: report.status === "completed" ? "#10b981" : 
                     report.status === "active" ? "#ef4444" : "#f59e0b",
          fillOpacity: 0.8,
          strokeColor: "#ffffff",
          strokeWeight: 2,
        },
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 8px; max-width: 200px;">
            <h3 style="font-weight: bold; margin-bottom: 4px; text-transform: capitalize;">${report.waste_type}</h3>
            <p style="margin: 4px 0; font-size: 14px;">${report.location_name || "Unknown location"}</p>
            <p style="margin: 4px 0; font-size: 12px; color: #666;">Status: <span style="text-transform: capitalize;">${report.status}</span></p>
            ${report.description ? `<p style="margin: 4px 0; font-size: 12px;">${report.description}</p>` : ""}
          </div>
        `,
      });

      marker.addListener("click", () => {
        infoWindow.open(map, marker);
      });
    });

    // Try to get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          
          new window.google.maps.Marker({
            position: userLocation,
            map: map,
            title: "Your Location",
            icon: {
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: "#3b82f6",
              fillOpacity: 1,
              strokeColor: "#ffffff",
              strokeWeight: 3,
            },
          });

          map.setCenter(userLocation);
          map.setZoom(12);
        },
        () => {
          console.log("Geolocation permission denied or unavailable");
        }
      );
    }
  };

  const checkAuth = async () => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated !== 'true') {
      navigate("/auth");
    }
  };

  const fetchReports = async () => {
    const mockReports = JSON.parse(localStorage.getItem('mockReports') || '[]');
    setReports(mockReports);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Waste Map
          </h1>
          <p className="text-muted-foreground">Interactive map showing waste reports and cleanup locations</p>
        </div>

        {!apiKeyConfigured ? (
          <Card className="p-8">
            <div className="flex flex-col items-center justify-center min-h-[500px] space-y-4">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">Google Maps Setup Required</h3>
              <p className="text-muted-foreground text-center max-w-md">
                Add your Google Maps API key to the .env file (VITE_GOOGLE_MAPS_API_KEY) to display the interactive map.
              </p>
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <p className="text-sm font-mono">
                  Total Reports: <span className="font-bold text-primary">{reports.length}</span>
                </p>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="p-0 overflow-hidden">
            <div ref={mapRef} className="w-full h-[600px]" />
            <div className="p-4 bg-muted/50 flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <span>Active ({reports.filter(r => r.status === "active").length})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span>Pending ({reports.filter(r => r.status === "pending").length})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-secondary" />
                <span>Completed ({reports.filter(r => r.status === "completed").length})</span>
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Your Location</span>
              </div>
            </div>
          </Card>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.slice(0, 6).map((report) => (
            <Card key={report.id} className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium capitalize">{report.waste_type}</h4>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  report.status === "completed" ? "bg-secondary/20 text-secondary" :
                  report.status === "active" ? "bg-destructive/20 text-destructive" :
                  "bg-accent/20 text-accent"
                }`}>
                  {report.status}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{report.location_name || "Unknown location"}</p>
              <div className="text-xs text-muted-foreground mt-2">
                {report.location_lat.toFixed(4)}, {report.location_lng.toFixed(4)}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapPage;