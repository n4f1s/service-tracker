import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, FileText, Shield, Bell, Users, BarChart } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <div className="bg-gradient-hero text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                ✨ Professional Service Tracking
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Track Your Services
              <span className="block text-brand mt-2">Effortlessly</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A simple, powerful platform for managing service requests. Create services, track progress, and keep clients informed—all in one place.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Link to="/track">
                <Button size="lg" variant="brand" className="gap-2">
                  <Search className="h-5 w-5" />
                  Track Service
                </Button>
              </Link>
              <Link to="/new">
                <Button size="lg" variant="outline" className="gap-2">
                  <FileText className="h-5 w-5" />
                  Create Service
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent service tracking in three easy steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-brand/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-brand-light rounded-lg flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-brand" />
                </div>
                <CardTitle>1. Create Service</CardTitle>
                <CardDescription>
                  Fill out a simple form with your service details. Get an instant tracking number.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-brand/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-brand-light rounded-lg flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-brand" />
                </div>
                <CardTitle>2. Track Progress</CardTitle>
                <CardDescription>
                  Use your tracking number to check real-time status updates anytime, anywhere.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-brand/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-brand-light rounded-lg flex items-center justify-center mb-4">
                  <Bell className="h-6 w-6 text-brand" />
                </div>
                <CardTitle>3. Stay Informed</CardTitle>
                <CardDescription>
                  Receive email notifications whenever your service status changes.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage services efficiently
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Shield className="h-8 w-8 text-brand mb-2" />
                <CardTitle className="text-lg">Secure Tracking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Unique tracking numbers ensure your service data stays private and secure.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-brand mb-2" />
                <CardTitle className="text-lg">No Login Required</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Clients can track services instantly without creating an account.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BarChart className="h-8 w-8 text-brand mb-2" />
                <CardTitle className="text-lg">Admin Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Complete management interface with analytics, exports, and audit logs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-hero">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Create your first service or track an existing one
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/new">
              <Button size="lg" variant="secondary" className="gap-2">
                <FileText className="h-5 w-5" />
                Create Service
              </Button>
            </Link>
            <Link to="/admin">
              <Button size="lg" variant="outline" className="gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20">
                <Shield className="h-5 w-5" />
                Admin Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-white">
        <div className="container mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 BrandClamp Service Tracker. Built with Lovable.
          </p>
        </div>
      </footer>
    </div>
  );
}
