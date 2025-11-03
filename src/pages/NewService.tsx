import { useState } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { FileText, CheckCircle, Copy, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function NewService() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    serviceName: "",
    serviceDescription: "",
    clientName: "",
    clientEmail: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    if (!formData.serviceName || !formData.serviceDescription || !formData.clientName || !formData.clientEmail) {
      toast.error("Please fill in all fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.clientEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Generate tracking number (in real app, this would come from backend)
      const newTrackingNumber = `SERV${String(Math.floor(Math.random() * 900) + 100).padStart(3, '0')}`;
      setTrackingNumber(newTrackingNumber);
      setIsSubmitted(true);
      setIsLoading(false);
      toast.success("Service created successfully!");
    }, 1000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(trackingNumber);
    toast.success("Tracking number copied!");
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setTrackingNumber("");
    setFormData({
      serviceName: "",
      serviceDescription: "",
      clientName: "",
      clientEmail: "",
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
        <Header />
        
        <main className="container mx-auto px-4 py-12 max-w-2xl">
          <Card className="border-2 border-brand shadow-xl">
            <CardHeader className="text-center bg-gradient-card">
              <div className="w-16 h-16 bg-brand rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-3xl">Service Created!</CardTitle>
              <CardDescription className="text-base">
                Your service has been successfully registered
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="bg-brand-light rounded-lg p-6 text-center">
                <p className="text-sm text-muted-foreground mb-2">Your Tracking Number</p>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <code className="text-3xl font-bold font-mono text-brand">
                    {trackingNumber}
                  </code>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={handleCopy}
                    className="h-8 w-8"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Save this number to track your service status
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">What's Next?</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-brand mt-0.5">✓</span>
                    <span>A confirmation email has been sent to {formData.clientEmail}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand mt-0.5">✓</span>
                    <span>You'll receive notifications when your service status changes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand mt-0.5">✓</span>
                    <span>Use your tracking number to check status anytime</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Link to="/track" className="flex-1">
                  <Button variant="brand" className="w-full gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Track Now
                  </Button>
                </Link>
                <Button variant="outline" onClick={handleReset} className="flex-1">
                  Create Another
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <Header />
      
      <main className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3">Create New Service</h1>
          <p className="text-lg text-muted-foreground">
            Fill in the details to get your tracking number
          </p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-brand" />
              Service Information
            </CardTitle>
            <CardDescription>
              All fields are required
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="serviceName">Service Name</Label>
                <Input
                  id="serviceName"
                  placeholder="e.g., Website Development"
                  value={formData.serviceName}
                  onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                  maxLength={100}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="serviceDescription">Service Description</Label>
                <Textarea
                  id="serviceDescription"
                  placeholder="Describe what needs to be done..."
                  value={formData.serviceDescription}
                  onChange={(e) => setFormData({ ...formData, serviceDescription: e.target.value })}
                  rows={4}
                  maxLength={500}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  {formData.serviceDescription.length}/500 characters
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="clientName">Client Name</Label>
                  <Input
                    id="clientName"
                    placeholder="John Doe"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="clientEmail">Client Email</Label>
                  <Input
                    id="clientEmail"
                    type="email"
                    placeholder="client@example.com"
                    value={formData.clientEmail}
                    onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                    maxLength={255}
                    required
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" variant="brand" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creating..." : "Create Service"}
                </Button>
              </div>

              <p className="text-xs text-center text-muted-foreground">
                By submitting, you'll receive a unique tracking number and email notifications about your service status.
              </p>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
