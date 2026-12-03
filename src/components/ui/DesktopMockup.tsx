import { cn } from "@/lib/utils";

type DesktopMockupProps = {
  image: string;
  alt: string;
  urlLabel?: string;
  className?: string;
};

export function DesktopMockup({
  image,
  alt,
  urlLabel = "dashboard.kitchflowapp.com",
  className,
}: DesktopMockupProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-background shadow-lift",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-border bg-muted/70 px-3 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
        </div>
        <div className="min-w-0 flex-1 rounded-md border border-border/80 bg-background px-3 py-1 text-[11px] text-muted-foreground truncate">
          {urlLabel}
        </div>
      </div>
      <div className="relative bg-muted">
        <img
          src={image}
          alt={alt}
          className="block h-auto w-full"
          loading="lazy"
        />
      </div>
    </div>
  );
}
