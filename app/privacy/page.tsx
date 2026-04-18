import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  ...buildMetadata({
    title:       "Privacy Policy | RoyalX Casino – How We Protect Your Data",
    description: "Read RoyalX Casino's privacy policy. Learn how we collect, use, and protect your personal data. GDPR-compliant and transparent data practices.",
    path:        "/privacy",
  }),
  robots: { index: false, follow: false },
};

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      "**Account Information:** Mobile number, username, and password when you register.",
      "**Payment Information:** Transaction records for JazzCash and EasyPaisa payments. We do not store full payment credentials.",
      "**Device Information:** Device type, OS version, IP address, and browser type for security and technical support.",
      "**Usage Data:** Games played, session duration, and activity logs to improve our platform.",
      "**Identity Verification:** CNIC details if you choose to verify your account for higher withdrawal limits.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "To provide and maintain our gaming platform and process payments.",
      "To verify your identity and prevent fraud or unauthorised account access.",
      "To send you important account notifications and support communications.",
      "To improve our games, features, and overall player experience.",
      "To comply with legal obligations and prevent money laundering.",
    ],
  },
  {
    title: "3. Data Sharing",
    content: [
      "We do not sell, rent, or trade your personal information to third parties.",
      "Payment processors (JazzCash, EasyPaisa) receive only the minimum data needed to process transactions.",
      "We may share data with law enforcement if legally required to do so.",
      "Anonymised, aggregated data may be used for analytics and platform improvement.",
    ],
  },
  {
    title: "4. Data Security",
    content: [
      "All data is transmitted using 256-bit SSL encryption — the same standard used by major banks.",
      "Passwords are hashed and never stored in plain text.",
      "Access to personal data is restricted to authorised staff only.",
      "We conduct regular security audits and vulnerability assessments.",
    ],
  },
  {
    title: "5. Data Retention",
    content: [
      "Account data is retained while your account is active.",
      "After account closure, data is retained for 7 years for legal and regulatory compliance.",
      "You can request deletion of your personal data by contacting support@royalxcasino.com.",
    ],
  },
  {
    title: "6. Your Rights",
    content: [
      "**Access:** You can request a copy of all personal data we hold about you.",
      "**Correction:** You can update inaccurate information through your profile settings.",
      "**Deletion:** You can request account and data deletion at any time.",
      "**Portability:** You can request your data in a portable format.",
      "To exercise any of these rights, contact support@royalxcasino.com.",
    ],
  },
  {
    title: "7. Cookies",
    content: [
      "We use essential cookies to maintain your session and security.",
      "Analytics cookies help us understand how players use our platform.",
      "You can disable non-essential cookies in your browser settings.",
    ],
  },
  {
    title: "8. Changes to This Policy",
    content: [
      "We may update this Privacy Policy periodically. Changes will be notified via in-app notifications.",
      "Continued use of RoyalX Casino after changes constitutes acceptance of the updated policy.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Privacy Policy", url: "/privacy" }])) }} />

      <section className="page-hero" aria-labelledby="privacy-h1">
        <div className="max-w-4xl mx-auto px-6">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
          <h1 id="privacy-h1" className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Privacy Policy</h1>
          <p className="text-base" style={{ color: "var(--text-muted)" }}>Last updated: April 9, 2026 · Effective: April 9, 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="casino-card p-8 mb-8">
            <p className="text-sm leading-relaxed m-0" style={{ color: "var(--text-muted)" }}>
              This Privacy Policy explains how <strong className="text-white">RoyalX Casino</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, and protects your personal information when you use our gaming platform. By using RoyalX Casino, you agree to the practices described in this policy.
            </p>
          </div>

          <div className="space-y-10">
            {sections.map((sec) => (
              <div key={sec.title}>
                <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>{sec.title}</h2>
                <ul className="space-y-2">
                  {sec.content.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-muted)" }}>
                      <span className="flex-shrink-0 mt-1" style={{ color: "#D4AF37" }}>✦</span>
                      <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, "<strong style='color:#F0EAD6'>$1</strong>") }} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 casino-card p-6">
            <h3 className="font-bold text-base mb-2" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Contact Us About Privacy</h3>
            <p className="text-sm m-0" style={{ color: "var(--text-muted)" }}>
              For any privacy-related questions or to exercise your data rights, contact us at{" "}
              <a href="mailto:support@royalxcasino.com" style={{ color: "#D4AF37" }}>support@royalxcasino.com</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
