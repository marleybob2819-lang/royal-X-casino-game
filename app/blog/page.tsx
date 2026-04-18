import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { blogPosts }  from "@/lib/data";
import { BlogGrid }   from "@/components/sections/BlogGrid";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = buildMetadata({
  title:       "RoyalX Casino Blog | APK Download, Tips, Games & Guides – Pakistan 2026",
  description: "Read expert guides on RoyalX Casino — APK download, deposit & withdrawal, game tips, registration guide, and safety review for Pakistani players.",
  keywords:    "RoyalX Casino blog, RoyalX Casino guide, RoyalX Casino tips Pakistan, Aviator tips, Dragon Tiger strategy, real money game guide Pakistan",
  path:        "/blog",
});

const categories = ["All", "Download", "Payments", "Games", "Strategy", "Guide", "Review", "Update", "About"];

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }])) }} />

      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="blog-h1">
        <div className="max-w-6xl mx-auto px-6">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <h1 id="blog-h1" className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>
            RoyalX Casino Blog &amp; Guides
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Expert guides on downloading RoyalX Casino, tips for Aviator &amp; Dragon Tiger, payment help, and everything Pakistani players need to know.
          </p>
        </div>
      </section>

      {/* ALL POSTS */}
      <section className="py-16" style={{ background: "var(--bg-section)" }} aria-labelledby="posts-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 id="posts-heading" className="text-3xl font-bold" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>
              RoyalX Casino – Tips, Guides &amp; Reviews
            </h2>
          </div>
          <BlogGrid posts={blogPosts} categories={categories} />
        </div>
      </section>
    </>
  );
}
