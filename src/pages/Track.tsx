import { useState } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, ServiceStatus } from "@/components/StatusBadge";
import { Search, Package, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ServiceResult {
  trackingNumber: string;
  serviceName: string;
  status: ServiceStatus;
}

export default function Track() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [result, setResult] = useState<ServiceResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Demo tracking numbers for quick access
  const demoNumbers = ["SERV001", "SERV002", "SERV003", "SERV004", "SERV005"];

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!trackingNumber.trim()) {
      setError("Please enter a tracking number");
      return;
    }

    setIsLoading(true);

    // Simulate API call with demo data
    setTimeout(() => {
      // Demo data
      const demoServices: Record<string, ServiceResult> = {
        SERV001: { trackingNumber: "SERV001", serviceName: "Website Development", status: "In Progress" },
        SERV002: { trackingNumber: "SERV002", serviceName: "Brand Identity Design", status: "Completed" },
        SERV003: { trackingNumber: "SERV003", serviceName: "SEO Optimization", status: "Pending" },
        SERV004: { trackingNumber: "SERV004", serviceName: "Content Writing", status: "Wait for Approval" },
        SERV005: { trackingNumber: "SERV005", serviceName: "Social Media Management", status: "On Going" },
      };

      const found = demoServices[trackingNumber.toUpperCase()];
      
      if (found) {
        setResult(found);
      } else {
        setError("Service not found. Please check your tracking number and try again.");
      }
      
      setIsLoading(false);
    }, 800);
  };

  const handleDemoClick = (number: string) => {
    setTrackingNumber(number);
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <Header />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3">Track Your Service</h1>
          <p className="text-lg text-muted-foreground">
            Enter your tracking number to view the current status
          </p>
        </div>

        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-brand" />
              Service Lookup
            </CardTitle>
            <CardDescription>
              Enter your tracking number (e.g., SERV001)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleTrack} className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="SERV###"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
                  className="text-lg font-mono"
                  maxLength={10}
                />
                <Button type="submit" variant="brand" disabled={isLoading}>
                  {isLoading ? "Searching..." : "Track"}
                </Button>
              </div>

              {/* Demo chips */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="text-sm text-muted-foreground">Try demo:</span>
                {demoNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleDemoClick(num)}
                    className="px-3 py-1 text-xs font-mono rounded-full border border-brand/30 bg-brand-light text-brand hover:bg-brand/10 transition-colors"
                  >
                    {num}
                  </button>
                ))}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Error */}
        {error && (
          <Alert variant="destructive" className="mb-8">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Result */}
        {result && (
          <Card className="border-2 border-brand/20 shadow-xl">
            <CardHeader className="bg-gradient-card">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-brand" />
                    <span className="text-sm font-mono text-muted-foreground">
                      {result.trackingNumber}
                    </span>
                  </div>
                  <CardTitle className="text-2xl">{result.serviceName}</CardTitle>
                </div>
                <StatusBadge status={result.status} />
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Current Status</h3>
                  <p className="text-muted-foreground">
                    Your service is currently <strong>{result.status}</strong>. You will receive an email notification when the status changes.
                  </p>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Need help? Contact our support team with your tracking number.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Help text when no result */}
        {!result && !error && (
          <Card className="bg-muted/50">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <Package className="h-12 w-12 text-muted-foreground mx-auto opacity-50" />
                <h3 className="font-semibold">Ready to Track</h3>
                <p className="text-sm text-muted-foreground">
                  Enter your tracking number above or click one of the demo numbers to see an example.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
