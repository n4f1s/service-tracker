import { Badge } from "@/components/ui/badge";

export type ServiceStatus = 
  | "Pending" 
  | "On Going" 
  | "Working" 
  | "Wait for Approval" 
  | "Approved" 
  | "In Progress" 
  | "Hold" 
  | "Completed";

interface StatusBadgeProps {
  status: ServiceStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getVariant = (status: ServiceStatus) => {
    switch (status) {
      case "Pending":
        return "pending";
      case "On Going":
      case "Working":
      case "In Progress":
      case "Wait for Approval":
        return "progress";
      case "Approved":
      case "Completed":
        return "completed";
      case "Hold":
        return "hold";
      default:
        return "default";
    }
  };

  return (
    <Badge variant={getVariant(status)} className="font-medium">
      {status}
    </Badge>
  );
}
