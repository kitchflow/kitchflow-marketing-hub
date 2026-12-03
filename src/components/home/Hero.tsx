import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { PlatformCTAs } from "@/components/home/PlatformCTAs";
import { ProductStage } from "@/components/home/ProductStage";
import homeImg from "@/assets/screens/mobile-home.png";
import desktopImg from "@/assets/screens/desktop-dashboard.png";

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_hsl(var(--primary)/0.08),_transparent_55%)]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
            className="lg:col-span-5"
          >
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary-soft px-3.5 py-1.5 text-xs font-medium text-primary"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-primary animate-pulse-dot" />
                <span className="relative h-2 w-2 rounded-full bg-primary" />
              </span>
              {t("hero.badge")}
            </motion.div>

            <motion.h1
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
            >
              {t("hero.title")}
            </motion.h1>

            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              className="mt-6 text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              className="mt-8"
            >
              <PlatformCTAs />
            </motion.div>

            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              className="mt-6 text-sm text-muted-foreground"
            >
              {t("hero.social")}
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <ProductStage
              title={t("hero.stageTitle")}
              phoneImage={homeImg}
              phoneAlt={t("hero.stagePhoneAlt")}
              desktopImage={desktopImg}
              desktopAlt={t("hero.stageDesktopAlt")}
              glow
              eager
              className="ps-2 pe-1 sm:ps-6"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
