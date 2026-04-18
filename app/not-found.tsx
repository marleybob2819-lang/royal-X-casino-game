import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero min-h-screen flex items-center justify-center" aria-labelledby="notfound-h1">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <div className="text-8xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "rgba(212,175,55,0.2)" }}>
          404
        </div>
        <h1 id="notfound-h1" className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>
          Page Not Found
        </h1>
        <p className="text-base mb-8" style={{ color: "var(--text-muted)" }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="btn-primary">← Back to Homepage</Link>
          <Link href="/blog" className="btn-outline">Browse Blog</Link>
        </div>
      </div>
    </section>
  );
}
