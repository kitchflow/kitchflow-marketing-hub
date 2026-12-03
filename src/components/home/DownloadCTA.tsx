import { useTranslation } from "react-i18next";
import { PlatformCTAs } from "@/components/home/PlatformCTAs";

export function DownloadCTA() {
  const { t } = useTranslation();

  return (
    <section id="download" className="py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          {t("download.title")}
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          {t("download.subtitle")}
        </p>
        <div className="mt-8 flex justify-center">
          <PlatformCTAs align="center" />
        </div>
      </div>
    </section>
  );
}
