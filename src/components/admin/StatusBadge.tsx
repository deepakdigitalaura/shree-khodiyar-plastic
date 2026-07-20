import { Badge } from "@/components/ui/badge";

export function StatusBadge({ on, onLabel = "Yes", offLabel = "No" }: { on: boolean; onLabel?: string; offLabel?: string }) {
  return (
    <Badge variant={on ? "success" : "secondary"} className="font-normal">
      {on ? onLabel : offLabel}
    </Badge>
  );
}

export function RobotsBadge({ robots }: { robots: string | null | undefined }) {
  const value = robots || "index, follow";
  const isNoIndex = /noindex/i.test(value);
  return (
    <Badge variant={isNoIndex ? "warning" : "success"} className="font-normal">
      {value}
    </Badge>
  );
}
