import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AppleLogo } from "@/components/ui/AppleLogo";
import { Button } from "@/components/ui/KFButton";
import { APP_STORE_URL, DASHBOARD_DEMO_URL, DASHBOARD_URL } from "@/lib/seo";
import { cn } from "@/lib/utils";

type PlatformCTAsProps = {
  align?: "start" | "center";
  className?: string;
  size?: "md" | "lg";
};

export function PlatformCTAs({ align = "start", className, size = "lg" }: PlatformCTAsProps) {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center",
        className,
      )}
    >
      <a href={DASHBOARD_DEMO_URL} className={cn(align === "center" && "w-full sm:w-auto")}>
        <Button size={size} className={cn("group w-full sm:w-auto", align === "center" && "sm:min-w-[200px]")}>
          {t("cta.tryDemo")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl-flip" />
        </Button>
      </a>

      <div
        className={cn(
          "flex flex-col gap-3 sm:flex-row",
          align === "center" && "w-full justify-center sm:w-auto",
        )}
      >
        <a href={DASHBOARD_URL} className="w-full sm:w-auto">
          <Button variant="outline" size={size} className="w-full sm:w-auto group">
            {t("cta.dashboard")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl-flip" />
          </Button>
        </a>
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
          <Button variant="outline" size={size} className="w-full sm:w-auto group">
            <AppleLogo className="h-4 w-4" />
            {t("cta.ios")}
          </Button>
        </a>
      </div>
    </div>
  );
}
