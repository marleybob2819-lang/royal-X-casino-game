import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/config";

const col1 = [
  { label: "Download APK",        href: "/blog/download-royalx-casino-apk"              },
  { label: "About Us",            href: "/blog/royalx-casino-about-us"                   },
  { label: "Contact",             href: "/contact"                                        },
];
const col2 = [
  { label: "Top Games",           href: "/blog/top-royalx-casino-games"                  },
  { label: "Tips & Tricks",       href: "/blog/royalx-casino-tips"                       },
  { label: "Account Registration",href: "/blog/royalx-casino-account-registration"       },
  { label: "Safety Review",       href: "/blog/royalx-casino-safety-in-pakistan"         },
  { label: "Latest Version",      href: "/blog/royalx-casino-latest-version-2026"        },
];
const col3 = [
  { label: "Privacy Policy",      href: "/privacy" },
  { label: "Terms & Disclaimer",  href: "/terms"   },
  { label: "Blog",                href: "/blog"    },
];

export function Footer() {
  return (
    <footer
      className="border-t"
      style={{ background: "var(--bg-alt)", borderColor: "var(--line)" }}
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4" aria-label="Royal X Casino">
              <img
                src="/images/FAVICON-Royalx-Casino.webp"
                alt="Royal X Casino logo"
                width={170}
                height={50}
                className="flex-shrink-0"
                style={{ height: 50, width: "auto", maxWidth: 170 }}
              />
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>
              Pakistan&apos;s No.1 real money gaming platform. 100+ games, instant withdrawals via Easypaisa &amp; JazzCash.
            </p>
          </div>

          {/* Links col 1 */}
          <div>
            <p className="text-xs font-bold tracking-[0.15em] uppercase mb-4" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>
              Quick Links
            </p>
            <ul className="space-y-2.5">
              {col1.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm transition-colors duration-150 hover:text-[var(--text)]" style={{ color: "var(--text-2)" }}>
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-sm transition-colors duration-150 hover:text-[var(--text)]" style={{ color: "var(--text-2)" }}>
                  {SUPPORT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          {/* Links col 2 */}
          <div>
            <p className="text-xs font-bold tracking-[0.15em] uppercase mb-4" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>
              Game Guides
            </p>
            <ul className="space-y-2.5">
              {col2.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm transition-colors duration-150 hover:text-[var(--text)]" style={{ color: "var(--text-2)" }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + disclaimer */}
          <div>
            <p className="text-xs font-bold tracking-[0.15em] uppercase mb-4" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>
              Legal
            </p>
            <ul className="space-y-2.5 mb-5">
              {col3.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-sm transition-colors duration-150 hover:text-[var(--text)]" style={{ color: "var(--text-2)" }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed p-3 rounded-lg border" style={{ color: "var(--text-3)", borderColor: "var(--line)", background: "var(--bg-card)" }}>
              18+ only. Real money gaming involves financial risk. Play responsibly.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderColor: "var(--line)" }}>
          <p className="text-xs" style={{ color: "var(--text-3)" }}>
            © 2026 Royal X Casino. All rights reserved.
          </p>
          <div className="flex gap-5">
            {[{ l: "Privacy", h: "/privacy" }, { l: "Terms", h: "/terms" }, { l: "Contact", h: "/contact" }].map(({ l, h }) => (
              <Link key={l} href={h} className="text-xs transition-colors duration-150 hover:text-[var(--text)]" style={{ color: "var(--text-3)" }}>
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
