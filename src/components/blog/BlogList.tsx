import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { Post } from "@/types";
import { BlogCard } from "./BlogCard";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Inventory", "Waste", "Staff", "Operations"] as const;

export function BlogList({ posts }: { posts: Post[] }) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(
    () => (filter === "All" ? posts : posts.filter((p) => p.category === filter)),
    [posts, filter],
  );

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2 justify-center">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "h-9 px-4 rounded-full text-sm font-medium transition-colors border",
              filter === cat
                ? "bg-foreground text-background border-foreground"
                : "bg-background text-foreground border-border hover:border-foreground/40",
            )}
          >
            {cat === "All" ? t("blog.all") : cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">{t("blog.empty")}</p>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </>
  );
}
