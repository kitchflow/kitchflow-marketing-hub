import { createFileRoute } from "@tanstack/react-router";
import { client } from "@/lib/sanity";
import { allPostsQuery } from "@/lib/queries";
import type { Post } from "@/types";
import { BlogHubPage } from "@/components/blog/BlogHubPage";
import { DEFAULT_OG_IMAGE, SITE_URL, socialMetaTags } from "@/lib/seo";
import { blogHubAbsoluteUrl, blogHubAlternateLinks, HUB_META } from "@/lib/locale-path";
import { blogErrorHeaders, throwBlogFetchError } from "@/lib/blog-errors";

const LANG = "en" as const;
const meta = HUB_META[LANG];
const URL = blogHubAbsoluteUrl(LANG);

export const Route = createFileRoute("/blog/")({
  loader: async () => {
    try {
      const posts = await client.fetch<Post[]>(allPostsQuery, { lang: LANG });
      return { posts: posts ?? [] };
    } catch (error) {
      throwBlogFetchError(error, "listing:en");
    }
  },
  head: () => ({
    meta: socialMetaTags({
      documentTitle: meta.documentTitle,
      socialTitle: meta.socialTitle,
      description: meta.description,
      url: URL,
      image: DEFAULT_OG_IMAGE,
      imageAlt: meta.imageAlt,
      type: "website",
      locale: meta.locale,
    }),
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", type: "application/rss+xml", href: `${SITE_URL}/blog/feed.xml` },
      ...blogHubAlternateLinks(),
    ],
  }),
  headers: ({ match }) => blogErrorHeaders(match.status),
  component: BlogIndex,
});

function BlogIndex() {
  const { posts } = Route.useLoaderData();
  return <BlogHubPage lang={LANG} posts={posts} />;
}
