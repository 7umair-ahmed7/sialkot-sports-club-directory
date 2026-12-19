import { Clock, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CLUB_STATUS_META } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STATUS_ICONS = {
  PENDING: Clock,
  APPROVED: CheckCircle2,
  REJECTED: XCircle,
};

export function StatusBadge({ status = "PENDING", className }) {
  const meta = CLUB_STATUS_META[status] || CLUB_STATUS_META.PENDING;
  const Icon = STATUS_ICONS[status] || Clock;

  return (
    <Badge className={cn("font-semibold", meta.className, className)}>
      <Icon className="h-3 w-3" />
      {meta.label}
    </Badge>
  );
}
