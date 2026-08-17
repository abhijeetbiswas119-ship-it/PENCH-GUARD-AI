import { cn } from "@/lib/utils";

const tones = {
  success: "bg-success",
  warning: "bg-warning",
  critical: "bg-destructive",
  muted: "bg-muted-foreground",
  info: "bg-info",
} as const;

export function StatusDot({
  tone = "success",
  pulse = false,
  className,
}: {
  tone?: keyof typeof tones;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-flex size-2", className)}>
      {pulse && (
        <span
          className={cn("absolute inline-flex size-2 animate-ping rounded-full opacity-60", tones[tone])}
        />
      )}
      <span className={cn("relative inline-flex size-2 rounded-full", tones[tone])} />
    </span>
  );
}
