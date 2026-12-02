import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { STATUS_LABELS, type SubscriptionStatus } from "@/types/subscription";

const subscriptionStatusBadgeClassNames = {
  trial: "sub-badge-trial",
  active: "sub-badge-active",
  expired: "sub-badge-expired",
  paused: "sub-badge-paused",
  cancelled: "sub-badge-cancelled",
} satisfies Record<SubscriptionStatus, string>;

interface SubscriptionStatusBadgeProps {
  status: SubscriptionStatus;
  className?: string | undefined;
}

export function SubscriptionStatusBadge({ status, className }: SubscriptionStatusBadgeProps) {
  const { label } = useI18n();

  return (
    <Badge
      variant="outline"
      className={cn("h-6 shrink-0 gap-1.5 whitespace-nowrap px-2 py-0.5 text-[11px] leading-none", subscriptionStatusBadgeClassNames[status], className)}
    >
      <span className="sub-badge-dot shrink-0" aria-hidden="true" />
      {label(STATUS_LABELS[status])}
    </Badge>
  );
}
