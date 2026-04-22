import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata, blogPostSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { blogPosts } from "@/lib/data";
import { Breadcrumb }   from "@/components/ui/Breadcrumb";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { APK_URL } from "@/lib/config";

interface Props { params: { slug: string } }

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return buildMetadata({
    title:         `${post.title} | RoyalX Casino`,
    description:   post.excerpt,
    keywords:      post.keywords,
    path:          `/blog/${post.slug}`,
    type:          "article",
    datePublished: post.dateISO,
    dateModified:  post.dateModifiedISO ?? post.dateISO,
    author:        post.author,
    image:         post.featureImage?.src ?? "/images/Royalx-casino-Game-Apk.webp",
  });
}

/** Converts markdown inline syntax to HTML (bold + links) */
function inlineHtml(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong style='color:#F0EAD6'>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "<a href='$2' style='color:#D4AF37;text-decoration:underline;text-underline-offset:3px;'>$1</a>");
}

/** Minimal markdown → JSX renderer */
function renderContent(md: string) {
  const lines = md.trim().replace(/\r/g, "").split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Horizontal rule
    if (line.trim() === "---") {
      elements.push(<hr key={i} style={{ borderColor: "var(--line-gold)", margin: "2rem 0", opacity: 0.5 }} />);
      i++; continue;
    }

    if (line.startsWith("## "))  { elements.push(<h2 key={i} dangerouslySetInnerHTML={{ __html: inlineHtml(line.slice(3)) }} />); i++; continue; }
    if (line.startsWith("### ")) { elements.push(<h3 key={i} dangerouslySetInnerHTML={{ __html: inlineHtml(line.slice(4)) }} />); i++; continue; }
    if (line.startsWith("#### ")){ elements.push(<h4 key={i} dangerouslySetInnerHTML={{ __html: inlineHtml(line.slice(5)) }} />); i++; continue; }
    if (line.startsWith("**") && line.endsWith("**") && !line.slice(2, -2).includes("**")) {
      elements.push(<p key={i} className="font-bold" style={{ color: "#F0EAD6" }}>{line.slice(2, -2)}</p>);
      i++; continue;
    }

    // Numbered list
    if (/^\d+\./.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\./.test(lines[i])) { items.push(lines[i].replace(/^\d+\.\s*/, "")); i++; }
      elements.push(<ol key={i} className="list-decimal">{items.map((item, j) => <li key={j} dangerouslySetInnerHTML={{ __html: inlineHtml(item) }} />)}</ol>);
      continue;
    }

    // Bullet list
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) { items.push(lines[i].slice(2)); i++; }
      elements.push(<ul key={i}>{items.map((item, j) => <li key={j} dangerouslySetInnerHTML={{ __html: inlineHtml(item) }} />)}</ul>);
      continue;
    }

    // Inline image
    if (line.startsWith("![")) {
      const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)/);
      if (imgMatch) {
        const [, alt, src] = imgMatch;
        elements.push(
          <figure key={i}>
            <img src={src} alt={alt} title={alt} loading="lazy" />
            {alt && <figcaption>{alt}</figcaption>}
          </figure>
        );
        i++; continue;
      }
    }

    // Table
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!lines[i].match(/^\|[-:\s|]+\|$/)) {
          rows.push(lines[i].split("|").filter(Boolean).map(c => c.trim()));
        }
        i++;
      }
      if (rows.length > 0) {
        const [header, ...body] = rows;
        elements.push(
          <table key={i}>
            <thead><tr>{header.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
            <tbody>{body.map((row, ri) => <tr key={ri}>{row.map((c, ci) => <td key={ci} dangerouslySetInnerHTML={{ __html: inlineHtml(c) }} />)}</tr>)}</tbody>
          </table>
        );
      }
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) { items.push(lines[i].slice(2)); i++; }
      elements.push(<blockquote key={i}>{items.map((t, j) => <p key={j} dangerouslySetInnerHTML={{ __html: inlineHtml(t) }} />)}</blockquote>);
      continue;
    }

    // Paragraph
    if (line.trim()) {
      elements.push(<p key={i} dangerouslySetInnerHTML={{ __html: inlineHtml(line) }} />);
    }
    i++;
  }

  return elements;
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  // Use per-post FAQs if available, otherwise fallback
  const faqs = post.faqs ?? [
    { question: "Is RoyalX Casino free to download?",             answer: "Yes — RoyalX Casino APK is completely free to download and install on any Android device running Android 5.0+." },
    { question: "How do I deposit money on RoyalX Casino?",       answer: "Open the app, tap Deposit, select JazzCash or EasyPaisa, enter your amount, and confirm. Funds appear within 1–3 minutes." },
    { question: "What is the minimum withdrawal amount?",         answer: "Minimum withdrawal is Rs. 100 for JazzCash and EasyPaisa. Withdrawals process in 5–15 minutes." },
    { question: "Can I play RoyalX Casino games for free?",       answer: "Yes — you can explore most games in demo or guest mode before depositing real money." },
    { question: "How long do withdrawals take on RoyalX Casino?", answer: "JazzCash and EasyPaisa withdrawals process in 5–15 minutes. Off-peak hours (2–10 AM) are fastest." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostSchema({ title: post.title, description: post.excerpt, datePublished: post.dateISO, dateModified: post.dateModifiedISO ?? post.dateISO, author: post.author, authorTitle: post.authorTitle, slug: post.slug })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: post.title, url: `/blog/${post.slug}` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      {/* HERO */}
      <section className="page-hero" aria-labelledby="post-h1">
        <div className="max-w-4xl mx-auto px-6">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />
          <div className="flex items-center gap-3 mb-4 justify-center">
            <span className="badge-gold">{post.category}</span>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{post.readTime}</span>
          </div>
          <h1 id="post-h1" className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>
            {post.title}
          </h1>
          <p className="text-base max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>{post.excerpt}</p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16" aria-labelledby="post-h1">
        <div className="max-w-3xl mx-auto px-6">
          <article itemScope itemType="https://schema.org/BlogPosting">
            <meta itemProp="headline"      content={post.title} />
            <meta itemProp="datePublished" content={post.dateISO} />
            <meta itemProp="author"        content={post.author} />

            {post.featureImage && (
              <figure className="mb-8">
                <img
                  src={post.featureImage.src}
                  alt={post.featureImage.alt}
                  title={post.featureImage.title}
                  className="w-full rounded-2xl"
                  style={{ border: "1px solid var(--border)" }}
                  loading="eager"
                  decoding="async"
                  width={1200}
                  height={630}
                />
                <figcaption className="text-xs text-center mt-2" style={{ color: "var(--text-muted)" }}>{post.featureImage.caption}</figcaption>
              </figure>
            )}

            <div className="article-body" itemProp="articleBody">
              {post.content ? renderContent(post.content) : <p style={{ color: "var(--text-muted)" }}>{post.excerpt}</p>}
            </div>

            {/* Download CTA */}
            <div className="mt-10 casino-card p-8 text-center">
              <p className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Ready to Play?</p>
              <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>Download RoyalX Casino APK for free and claim your welcome bonus today.</p>
              <a href={APK_URL} className="btn-primary inline-flex items-center gap-2" download>
                ⬇ Download RoyalX Casino APK
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* FULL FAQ */}
      <section className="py-16" style={{ background: "var(--bg-section)" }}>
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="section-label">Frequently Asked Questions</span>
            <h2 className="text-3xl font-bold" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>RoyalX Casino FAQ</h2>
            <div className="gold-divider" />
          </div>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
    </>
  );
}
