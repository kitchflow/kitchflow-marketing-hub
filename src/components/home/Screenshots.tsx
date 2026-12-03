import { useTranslation } from "react-i18next";
import { PlatformCTAs } from "@/components/home/PlatformCTAs";
import { ProductStage } from "@/components/home/ProductStage";
import homeImg from "@/assets/screens/mobile-home.png";
import inventoryImg from "@/assets/screens/mobile-inventory.png";
import staffImg from "@/assets/screens/mobile-staff.png";
import tasksImg from "@/assets/screens/mobile-tasks.png";
import wasteImg from "@/assets/screens/mobile-waste.png";
import shoppingImg from "@/assets/screens/mobile-shopping.png";

const screens = [
  { key: "home", image: homeImg },
  { key: "inventory", image: inventoryImg },
  { key: "staff", image: staffImg },
  { key: "tasks", image: tasksImg },
  { key: "waste", image: wasteImg },
  { key: "shopping", image: shoppingImg },
] as const;

export function Screenshots() {
  const { t } = useTranslation();

  return (
    <section className="py-20 lg:py-28 bg-surface overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {t("screens.title")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            {t("screens.subtitle")}
          </p>
          <div className="mt-8 flex justify-center">
            <PlatformCTAs align="center" size="md" />
          </div>
        </div>

        <div className="mt-16 grid gap-14 sm:grid-cols-2 lg:gap-16 xl:grid-cols-3">
          {screens.map(({ key, image }) => (
            <ProductStage
              key={key}
              title={t(`screens.labels.${key}`)}
              phoneImage={image}
              phoneAlt={t(`screens.alts.${key}.phone`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
