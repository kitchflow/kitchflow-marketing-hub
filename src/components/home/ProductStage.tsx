import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { DesktopMockup } from "@/components/ui/DesktopMockup";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { cn } from "@/lib/utils";

type ProductStageProps = {
  title: string;
  phoneImage: string;
  phoneAlt: string;
  /** When provided, builds phone + dashboard composition */
  desktopImage?: string;
  desktopAlt?: string;
  className?: string;
  glow?: boolean;
  eager?: boolean;
};

export function ProductStage({
  title,
  phoneImage,
  phoneAlt,
  desktopImage,
  desktopAlt,
  className,
  glow = false,
  eager = false,
}: ProductStageProps) {
  const { t } = useTranslation();
  const dual = Boolean(desktopImage);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      {...(eager
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "-10%" },
          })}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={cn("relative", className)}
    >
      <div
        className={cn(
          "relative",
          glow &&
            "after:pointer-events-none after:absolute after:inset-[8%] after:-z-10 after:rounded-[2rem] after:bg-primary/20 after:blur-3xl",
        )}
      >
        {dual ? (
          <>
            <DesktopMockup image={desktopImage!} alt={desktopAlt ?? title} />
            <div
              className={cn(
                "absolute z-10 w-[34%] min-w-[118px] max-w-[180px]",
                "bottom-[-8%] start-[-2%] sm:bottom-[-10%] sm:start-[-4%] sm:w-[30%] sm:max-w-[200px]",
                "drop-shadow-xl",
              )}
            >
              <PhoneMockup image={phoneImage} alt={phoneAlt} />
            </div>
          </>
        ) : (
          <div className="relative mx-auto flex max-w-md justify-center rounded-[2rem] bg-gradient-to-b from-primary/10 via-background to-background px-8 py-10 sm:px-12 sm:py-12">
            <div className="w-[220px] sm:w-[260px]">
              <PhoneMockup image={phoneImage} alt={phoneAlt} glow={glow} />
            </div>
          </div>
        )}
      </div>

      <figcaption
        className={cn(
          "flex flex-wrap items-end justify-between gap-3 px-1",
          dual ? "mt-10 sm:mt-12" : "mt-6",
        )}
      >
        <div>
          <p className="text-lg font-semibold tracking-tight">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {dual ? t("screens.stageHint") : t("screens.stageHintPhone")}
          </p>
        </div>
        <div className="flex gap-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          <span className="rounded-full border border-border bg-background px-2.5 py-1">
            {t("cta.platformPhone")}
          </span>
          {dual && (
            <span className="rounded-full border border-border bg-background px-2.5 py-1">
              {t("cta.platformDashboard")}
            </span>
          )}
        </div>
      </figcaption>
    </motion.figure>
  );
}
