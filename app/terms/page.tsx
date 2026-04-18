import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  ...buildMetadata({
    title:       "Terms & Disclaimer | RoyalX Casino – Terms of Use",
    description: "Read RoyalX Casino's terms of use and disclaimer. Understand the rules, responsible gaming requirements, and legal information for Pakistani players.",
    path:        "/terms",
  }),
  robots: { index: false, follow: false },
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    items: [
      "By downloading, installing, or using RoyalX Casino, you agree to these Terms of Use in full.",
      "If you do not agree with any part of these terms, do not use RoyalX Casino.",
      "We reserve the right to update these terms at any time. Continued use constitutes acceptance.",
    ],
  },
  {
    title: "2. Eligibility",
    items: [
      "You must be at least 18 years of age to use RoyalX Casino.",
      "You must be in a jurisdiction where real money gaming is permitted.",
      "You are responsible for determining whether using RoyalX Casino is legal in your location.",
      "We reserve the right to request proof of age at any time.",
    ],
  },
  {
    title: "3. Account Rules",
    items: [
      "Each player may only hold one account. Multiple accounts are prohibited and will result in termination.",
      "You are responsible for maintaining the security of your account credentials.",
      "You must not share your account with others or allow others to play on your behalf.",
      "We reserve the right to suspend or terminate accounts that violate these terms.",
    ],
  },
  {
    title: "4. Financial Terms",
    items: [
      "All deposits and withdrawals are processed through authorised Pakistani payment gateways (JazzCash, EasyPaisa).",
      "Bonus funds are subject to wagering requirements before withdrawal.",
      "We reserve the right to void winnings obtained through fraud, system errors, or bonus abuse.",
      "Withdrawals may be delayed for identity verification purposes.",
    ],
  },
  {
    title: "5. Fair Play",
    items: [
      "The use of bots, automated software, or cheating tools is strictly prohibited.",
      "Collusion with other players to gain unfair advantage is prohibited.",
      "Game outcomes are determined by certified RNG (Random Number Generator) systems.",
      "We reserve the right to investigate and act upon suspected unfair play.",
    ],
  },
  {
    title: "6. Responsible Gaming",
    items: [
      "Real money gaming involves financial risk. Never bet more than you can afford to lose.",
      "RoyalX Casino provides deposit limits, session reminders, and self-exclusion tools.",
      "If gaming is no longer fun or is causing financial stress, please use our self-exclusion feature.",
      "For gambling addiction support, visit BeGambleAware.org or GamCare.org.uk.",
    ],
  },
  {
    title: "7. Intellectual Property",
    items: [
      "All content on RoyalX Casino — including logos, graphics, and game assets — is our intellectual property.",
      "You may not reproduce, copy, or distribute any content without written permission.",
    ],
  },
  {
    title: "8. Limitation of Liability",
    items: [
      "RoyalX Casino is provided on an 'as is' basis without warranties of any kind.",
      "We are not liable for any financial losses incurred while playing on our platform.",
      "We are not responsible for technical issues caused by your device or internet connection.",
      "Our maximum liability to any player is limited to the amount deposited in the last 30 days.",
    ],
  },
  {
    title: "9. General Disclaimer",
    items: [
      "This website is for informational and promotional purposes. Real money gaming involves risk.",
      "Players are solely responsible for understanding and complying with laws in their jurisdiction.",
      "RoyalX Casino does not guarantee winnings or specific game outcomes.",
      "Past results are not indicative of future outcomes in any game.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Terms", url: "/terms" }])) }} />

      <section className="page-hero" aria-labelledby="terms-h1">
        <div className="max-w-4xl mx-auto px-6">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Terms & Disclaimer" }]} />
          <h1 id="terms-h1" className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Terms &amp; Disclaimer</h1>
          <p className="text-base" style={{ color: "var(--text-muted)" }}>Last updated: April 9, 2026 · Effective: April 9, 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="casino-card p-8 mb-8 border-l-4" style={{ borderLeftColor: "#D4AF37" }}>
            <p className="text-sm font-bold mb-2" style={{ color: "#D4AF37", fontFamily: "var(--font-cinzel)" }}>⚠️ Important Notice</p>
            <p className="text-sm leading-relaxed m-0" style={{ color: "var(--text-muted)" }}>
              Real money gaming involves financial risk. You may win or lose money. Please play responsibly. These Terms govern your use of RoyalX Casino. Read them carefully before using our platform.
            </p>
          </div>

          <div className="space-y-10">
            {sections.map((sec) => (
              <div key={sec.title}>
                <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>{sec.title}</h2>
                <ul className="space-y-2">
                  {sec.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-muted)" }}>
                      <span className="flex-shrink-0 mt-1" style={{ color: "#D4AF37" }}>✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 casino-card p-6">
            <h3 className="font-bold text-base mb-2" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Questions About These Terms?</h3>
            <p className="text-sm m-0" style={{ color: "var(--text-muted)" }}>
              Contact us at{" "}
              <a href="mailto:support@royalxcasino.com" style={{ color: "#D4AF37" }}>support@royalxcasino.com</a>
              {" "}if you have any questions about these terms or our policies.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
