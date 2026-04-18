import Link from "next/link";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article itemScope itemType="https://schema.org/BlogPosting">
      <Link href={`/blog/${post.slug}`} className="block group overflow-hidden rounded-xl border transition-colors duration-200" style={{ borderColor: "var(--line)", background: "var(--bg-card)" }}>
        {post.featureImage ? (
          <img
            src={post.featureImage.src}
            alt={post.featureImage.alt}
            title={post.featureImage.title}
            className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            style={{ height: "200px" }}
            loading="lazy"
            decoding="async"
            width={600}
            height={200}
          />
        ) : (
          <span className={`flex items-center justify-center bg-gradient-to-br ${post.bgClass}`} style={{ height: "200px", display: "flex" }}>
            <span className="text-5xl" aria-hidden="true">{post.emoji}</span>
          </span>
        )}
        <span className="block px-4 py-3">
          <span className="block text-sm font-bold leading-snug" style={{ fontFamily: "var(--font-cinzel)", color: "var(--text)" }} itemProp="headline">
            {post.title}
          </span>
        </span>
      </Link>
    </article>
  );
}
