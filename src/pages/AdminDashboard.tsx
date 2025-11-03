import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, ServiceStatus } from "@/components/StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Download, LogOut, ExternalLink, BarChart } from "lucide-react";
import { toast } from "sonner";

interface Service {
  id: string;
  trackingNumber: string;
  serviceName: string;
  clientName: string;
  clientEmail: string;
  status: ServiceStatus;
  createdAt: string;
  updatedAt: string;
}

const DEMO_SERVICES: Service[] = [
  {
    id: "1",
    trackingNumber: "SERV001",
    serviceName: "Website Development",
    clientName: "John Smith",
    clientEmail: "john@example.com",
    status: "In Progress",
    createdAt: "2025-01-15",
    updatedAt: "2025-01-20",
  },
  {
    id: "2",
    trackingNumber: "SERV002",
    serviceName: "Brand Identity Design",
    clientName: "Sarah Johnson",
    clientEmail: "sarah@example.com",
    status: "Completed",
    createdAt: "2025-01-10",
    updatedAt: "2025-01-18",
  },
  {
    id: "3",
    trackingNumber: "SERV003",
    serviceName: "SEO Optimization",
    clientName: "Michael Brown",
    clientEmail: "michael@example.com",
    status: "Pending",
    createdAt: "2025-01-22",
    updatedAt: "2025-01-22",
  },
  {
    id: "4",
    trackingNumber: "SERV004",
    serviceName: "Content Writing",
    clientName: "Emily Davis",
    clientEmail: "emily@example.com",
    status: "Wait for Approval",
    createdAt: "2025-01-18",
    updatedAt: "2025-01-21",
  },
  {
    id: "5",
    trackingNumber: "SERV005",
    serviceName: "Social Media Management",
    clientName: "David Wilson",
    clientEmail: "david@example.com",
    status: "On Going",
    createdAt: "2025-01-20",
    updatedAt: "2025-01-23",
  },
];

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

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>(DEMO_SERVICES);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    // Check authentication
    const isAuth = localStorage.getItem("isAdminAuthenticated");
    if (!isAuth) {
      navigate("/admin");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAdminAuthenticated");
    toast.success("Logged out successfully");
    navigate("/admin");
  };

  const handleExport = () => {
    // CSV export logic
    const csv = [
      ["Tracking Number", "Service Name", "Client Name", "Client Email", "Status", "Created At", "Updated At"],
      ...filteredServices.map((s) => [
        s.trackingNumber,
        s.serviceName,
        s.clientName,
        s.clientEmail,
        s.status,
        s.createdAt,
        s.updatedAt,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `services-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    toast.success("Services exported!");
  };

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.clientName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "all" || service.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statusCounts = services.reduce((acc, service) => {
    acc[service.status] = (acc[service.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage and track all services</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{services.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                In Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-status-progress">
                {(statusCounts["In Progress"] || 0) + (statusCounts["On Going"] || 0)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-status-pending">
                {statusCounts["Pending"] || 0}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-status-completed">
                {statusCounts["Completed"] || 0}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Actions */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by tracking number, service, or client..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  {STATUS_OPTIONS.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={handleExport} className="gap-2">
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Services Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Services ({filteredServices.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tracking #</TableHead>
                    <TableHead>Service Name</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredServices.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        No services found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredServices.map((service) => (
                      <TableRow key={service.id}>
                        <TableCell className="font-mono font-medium">
                          {service.trackingNumber}
                        </TableCell>
                        <TableCell>{service.serviceName}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{service.clientName}</div>
                            <div className="text-xs text-muted-foreground">
                              {service.clientEmail}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={service.status} />
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {service.createdAt}
                        </TableCell>
                        <TableCell className="text-right">
                          <Link to={`/admin/services/${service.id}`}>
                            <Button variant="ghost" size="sm" className="gap-2">
                              <ExternalLink className="h-4 w-4" />
                              View
                            </Button>
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
