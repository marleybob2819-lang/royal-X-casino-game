import Link from "next/link";

interface BreadcrumbItem { label: string; href?: string; }

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">›</span>}
            {item.href
              ? <Link href={item.href} className="hover:text-[#D4AF37] transition-colors">{item.label}</Link>
              : <span style={{ color: "#D4AF37" }}>{item.label}</span>
            }
          </li>
        ))}
      </ol>
    </nav>
  );
}
