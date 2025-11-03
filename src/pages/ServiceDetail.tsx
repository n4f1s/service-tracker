import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, ServiceStatus } from "@/components/StatusBadge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Save, Clock, User, Mail, FileText } from "lucide-react";
import { toast } from "sonner";

interface AuditEntry {
  id: string;
  user: string;
  action: string;
  oldStatus?: ServiceStatus;
  newStatus?: ServiceStatus;
  timestamp: string;
}

interface Service {
  id: string;
  trackingNumber: string;
  serviceName: string;
  serviceDescription: string;
  clientName: string;
  clientEmail: string;
  status: ServiceStatus;
  createdAt: string;
  updatedAt: string;
}

const STATUS_OPTIONS: ServiceStatus[] = [
  "Pending",
  "On Going",
  "Working",
  "Wait for Approval",
  "Approved",
  "In Progress",
  "Hold",
  "Completed",
];

const DEMO_SERVICE: Service = {
  id: "1",
  trackingNumber: "SERV001",
  serviceName: "Website Development",
  serviceDescription: "Complete website redesign with modern UI/UX, responsive design, and SEO optimization. Includes homepage, about, services, and contact pages.",
  clientName: "John Smith",
  clientEmail: "john@example.com",
  status: "In Progress",
  createdAt: "2025-01-15T10:30:00Z",
  updatedAt: "2025-01-20T14:45:00Z",
};

const DEMO_AUDIT: AuditEntry[] = [
  {
    id: "3",
    user: "admin@brandclamp.com",
    action: "Status changed",
    oldStatus: "On Going",
    newStatus: "In Progress",
    timestamp: "2025-01-20T14:45:00Z",
  },
  {
    id: "2",
    user: "admin@brandclamp.com",
    action: "Status changed",
    oldStatus: "Pending",
    newStatus: "On Going",
    timestamp: "2025-01-16T09:15:00Z",
  },
  {
    id: "1",
    user: "System",
    action: "Service created",
    timestamp: "2025-01-15T10:30:00Z",
  },
];

export default function ServiceDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [service, setService] = useState<Service>(DEMO_SERVICE);
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(DEMO_AUDIT);
  const [selectedStatus, setSelectedStatus] = useState<ServiceStatus>(service.status);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Check authentication
    const isAuth = localStorage.getItem("isAdminAuthenticated");
    if (!isAuth) {
      navigate("/admin");
    }
  }, [navigate]);

  const handleStatusUpdate = async () => {
    if (selectedStatus === service.status) {
      toast.info("Status hasn't changed");
      return;
    }

    setIsSaving(true);

    // Simulate API call
    setTimeout(() => {
      const newAuditEntry: AuditEntry = {
        id: String(Date.now()),
        user: "admin@brandclamp.com",
        action: "Status changed",
        oldStatus: service.status,
        newStatus: selectedStatus,
        timestamp: new Date().toISOString(),
      };

      setService({ ...service, status: selectedStatus, updatedAt: new Date().toISOString() });
      setAuditLog([newAuditEntry, ...auditLog]);
      setIsSaving(false);
      toast.success("Status updated! Email notification sent to client.");
    }, 1000);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Back Button */}
        <Link to="/admin/dashboard">
          <Button variant="ghost" className="mb-6 gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Service Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-mono text-muted-foreground mb-1">
                      {service.trackingNumber}
                    </div>
                    <CardTitle className="text-2xl">{service.serviceName}</CardTitle>
                  </div>
                  <StatusBadge status={service.status} />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-muted-foreground flex items-center gap-2 mb-2">
                    <FileText className="h-4 w-4" />
                    Description
                  </Label>
                  <p className="text-sm">{service.serviceDescription}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <Label className="text-muted-foreground flex items-center gap-2 mb-2">
                      <User className="h-4 w-4" />
                      Client Name
                    </Label>
                    <p className="font-medium">{service.clientName}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground flex items-center gap-2 mb-2">
                      <Mail className="h-4 w-4" />
                      Client Email
                    </Label>
                    <p className="font-medium">{service.clientEmail}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <Label className="text-muted-foreground text-xs">Created At</Label>
                    <p className="text-sm font-medium">{formatDate(service.createdAt)}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-xs">Last Updated</Label>
                    <p className="text-sm font-medium">{formatDate(service.updatedAt)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Audit Log */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-brand" />
                  Audit Log
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {auditLog.map((entry) => (
                    <div key={entry.id} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                      <div className="w-2 h-2 rounded-full bg-brand mt-2 flex-shrink-0" />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="font-medium text-sm">{entry.action}</p>
                            {entry.oldStatus && entry.newStatus && (
                              <div className="flex items-center gap-2 mt-1">
                                <StatusBadge status={entry.oldStatus} />
                                <span className="text-muted-foreground">→</span>
                                <StatusBadge status={entry.newStatus} />
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <span>{entry.user}</span> · <span>{formatDate(entry.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Status Management */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Update Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Current Status</Label>
                  <div className="p-3 bg-muted rounded-lg">
                    <StatusBadge status={service.status} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newStatus">New Status</Label>
                  <Select value={selectedStatus} onValueChange={(value) => setSelectedStatus(value as ServiceStatus)}>
                    <SelectTrigger id="newStatus">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STATUS_OPTIONS.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  variant="brand"
                  className="w-full gap-2"
                  onClick={handleStatusUpdate}
                  disabled={isSaving || selectedStatus === service.status}
                >
                  <Save className="h-4 w-4" />
                  {isSaving ? "Saving..." : "Save & Notify Client"}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  An email notification will be sent to the client when you save.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-brand-light border-brand/20">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2 text-sm">Email Preview</h3>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>To: {service.clientEmail}</p>
                  <p>Subject: Service Status Update - {service.trackingNumber}</p>
                  <div className="mt-3 p-3 bg-white rounded text-xs">
                    <p>Hello {service.clientName},</p>
                    <p className="mt-2">
                      Your service <strong>{service.serviceName}</strong> status has been updated to:{" "}
                      <strong>{selectedStatus}</strong>
                    </p>
                    <p className="mt-2">
                      Track: <code className="text-brand">{service.trackingNumber}</code>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
