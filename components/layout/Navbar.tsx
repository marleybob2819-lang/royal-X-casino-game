"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/",                                           label: "Home"     },
  { href: "/blog/download-royalx-casino-apk",           label: "Download" },
  { href: "/blog/royalx-casino-deposit-and-withdrawal", label: "Payments" },
  { href: "/blog/royalx-casino-for-pc",                 label: "For PC"   },
  { href: "/blog",                                       label: "Blog"     },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300"
      style={{
        background:     scrolled ? "rgba(13,13,18,0.97)" : "rgba(13,13,18,0.85)",
        backdropFilter: "blur(16px)",
        borderColor:    "var(--line)",
      }}
      role="banner"
    >
      <div className="max-w-6xl mx-auto px-6">
        <nav className="h-16 flex items-center justify-between" role="navigation" aria-label="Main navigation">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label="Royal X Casino home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/FAVICON-Royalx-Casino.webp"
              alt="Royal X Casino logo"
              width={160}
              height={44}
              className="flex-shrink-0"
              style={{ height: 44, width: "auto", maxWidth: 160 }}
            />
          </Link>

          {/* Desktop nav — right aligned */}
          <ul className="hidden lg:flex items-center gap-1 ml-auto">
            {navLinks.map(({ href, label }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className="px-3 py-2 text-xs font-semibold rounded transition-colors duration-150"
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      color: active ? "var(--gold)" : "var(--text-2)",
                    }}
                    onMouseEnter={e => { if (!active) (e.target as HTMLElement).style.color = "var(--text)"; }}
                    onMouseLeave={e => { if (!active) (e.target as HTMLElement).style.color = "var(--text-2)"; }}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg ml-auto"
            style={{ color: "var(--text-2)" }}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              {open
                ? <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                : <path fillRule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 5A.75.75 0 012.75 9h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 9.75zm0 5A.75.75 0 012.75 14h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 14.75z" clipRule="evenodd" />
              }
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        className="lg:hidden overflow-hidden transition-all duration-200"
        style={{
          maxHeight:  open ? "320px" : "0",
          borderTop:  open ? "1px solid var(--line)" : "none",
          background: "rgba(13,13,18,0.98)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors duration-150"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  color:      active ? "var(--gold)" : "var(--text-2)",
                  background: active ? "rgba(201,168,76,0.06)" : "transparent",
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
