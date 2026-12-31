import { Suspense } from "react";
import type { Metadata } from "next";
import HomePage from "components/HomePage";
import { getPublishedPosts } from "lib/blog-utils";

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.eprod.io",
  },
  openGraph: {
    url: "https://www.eprod.io",
  },
};

export default async function Page() {
  // Link every published guide from the homepage for crawl discovery (1 click).
  const { posts } = await getPublishedPosts(1, 100);
  const guides = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    metaDescription: p.metaDescription,
    category: p.category,
  }));

  return (
    <Suspense fallback={null}>
      <HomePage guides={guides} />
    </Suspense>
  );
}
