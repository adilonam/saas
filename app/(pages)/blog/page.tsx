import { getPublishedPosts } from "lib/blog-utils";
import UnifiedLayout from "components/UnifiedLayout";
import Footer from "components/Footer";
import { CalendarIcon, TagIcon } from "@heroicons/react/24/outline";

export const revalidate = 3600;

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogPage(props: PageProps) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;
  // Page size high enough that every published article appears with plain <a href> links
  // in the initial HTML (no JS-only pagination required for discovery).
  const { posts, totalPages, totalPosts } = await getPublishedPosts(page, 100);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": ["CollectionPage", "Blog"],
    name: "Productivity Guides & Free Tool Tutorials",
    description:
      "Free productivity guides and tool tutorials for PDF, calculators, AI writing, and workflows. Practical how-tos that link to free eProd tools—no sign-up.",
    url: "https://www.eprod.io/blog",
    isPartOf: {
      "@type": "WebSite",
      name: "eProd",
      url: "https://www.eprod.io",
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://www.eprod.io/blog/${post.slug}`,
        name: post.title,
        item: {
          "@type": "BlogPosting",
          headline: post.title,
          url: `https://www.eprod.io/blog/${post.slug}`,
          datePublished: post.publishedAt?.toISOString() ?? undefined,
          description: post.metaDescription ?? undefined,
        },
      })),
    },
  };

  return (
    <UnifiedLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Productivity Guides &amp; Blog
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Free how-tos for calculators, AI writing tools, and productivity workflows—no signup.
            Each guide links to a matching free tool on eProd.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {totalPosts} {totalPosts === 1 ? "article" : "articles"}
            {" · "}
            <a
              href="/blog/rss.xml"
              className="underline underline-offset-2 hover:text-foreground"
            >
              RSS feed
            </a>
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No articles published yet. Check back soon!</p>
          </div>
        ) : (
          <>
            {/* Crawlable Guides hub — plain descriptive anchors for every published guide */}
            <section id="guides" className="mb-12 border rounded-lg p-6 bg-card">
              <h2 className="text-2xl font-bold mb-2">All Guides</h2>
              <p className="text-sm text-muted-foreground mb-4 max-w-3xl">
                Full index of published how-tos. Linked from the homepage Guides section and from
                matching tool pages—use these descriptive links to open any guide.
              </p>
              <ul className="columns-1 sm:columns-2 gap-x-8 space-y-2 text-sm">
                {posts.map((post) => (
                  <li key={`hub-${post.slug}`} className="break-inside-avoid">
                    <a
                      href={`/blog/${post.slug}`}
                      className="text-primary underline underline-offset-2 hover:text-foreground"
                    >
                      {post.title}
                    </a>
                    {post.category ? (
                      <span className="text-muted-foreground"> — {post.category}</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {posts.map((post) => (
                <a
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 hover:scale-[1.02] bg-card block"
                >
                  {post.coverImage && (
                    <div className="aspect-video bg-muted overflow-hidden">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    {post.metaDescription && (
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {post.metaDescription}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {post.publishedAt && (
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="w-4 h-4" />
                          <time dateTime={post.publishedAt.toISOString()}>
                            {new Date(post.publishedAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </time>
                        </div>
                      )}
                      {post.category && (
                        <div className="flex items-center gap-1">
                          <TagIcon className="w-4 h-4" />
                          <span>{post.category}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center gap-2">
                {page > 1 && (
                  <a
                    href={`/blog?page=${page - 1}`}
                    className="px-4 py-2 border rounded-md hover:bg-muted transition-colors"
                  >
                    Previous
                  </a>
                )}
                <div className="px-4 py-2 border rounded-md bg-muted">
                  Page {page} of {totalPages}
                </div>
                {page < totalPages && (
                  <a
                    href={`/blog?page=${page + 1}`}
                    className="px-4 py-2 border rounded-md hover:bg-muted transition-colors"
                  >
                    Next
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </div>
      <Footer />
    </UnifiedLayout>
  );
}
