import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { contactFaqs } from "@/lib/data";
import { Breadcrumb }   from "@/components/ui/Breadcrumb";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ContactForm }  from "@/components/sections/ContactForm";
import { WHATSAPP_NUMBER } from "@/lib/config";

export const metadata: Metadata = {
  ...buildMetadata({
    title:       "Contact RoyalX Casino | 24/7 Support Pakistan – WhatsApp, Live Chat & Email",
    description: "Contact RoyalX Casino 24/7 via live chat, WhatsApp, or email. Get instant help with deposits, withdrawals, games & account issues. Urdu support available.",
    keywords:    "contact RoyalX Casino, RoyalX Casino support, casino help Pakistan, casino support Urdu, RoyalX live chat",
    path:        "/contact",
  }),
  robots: { index: false, follow: false },
};

const channels = [
  { emoji: "💬", title: "Live Chat",       desc: "Connect with a support agent in under 2 minutes. Available 24 hours, 7 days a week.",     cta: "Start Live Chat",  href: "#",                              outline: false },
  { emoji: "📱", title: "WhatsApp",        desc: "Message us for quick help with deposits, withdrawals, or account questions.",               cta: "WhatsApp Us",      href: `https://wa.me/${WHATSAPP_NUMBER}`, outline: true  },
  { emoji: "📧", title: "Email Support",   desc: "For detailed queries or complaints — email our team. We reply within 4 hours.",            cta: "Send Email",       href: "mailto:support@royalxcasino.com", outline: true  },
];

const responseTimes = [
  { value: "<2 min", label: "Live Chat",   desc: "Average live chat response time."            },
  { value: "<5 min", label: "WhatsApp",    desc: "Typical WhatsApp reply time."                },
  { value: "<4 hrs", label: "Email",       desc: "All emails answered within 4 hours."         },
  { value: "24/7",   label: "Always Open", desc: "Support never closes — including weekends."  },
];

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Contact", url: "/contact" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(contactFaqs)) }} />

      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="contact-h1">
        <div className="max-w-6xl mx-auto px-6">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
          <h1 id="contact-h1" className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>
            Contact RoyalX Casino
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Our support team is available <strong className="text-white">24 hours a day, 7 days a week</strong> to help with any question or issue — in English or Urdu.
          </p>
        </div>
      </section>

      {/* SUPPORT CHANNELS */}
      <section className="py-24" aria-labelledby="channels-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="section-label">How to Reach Us</span>
            <h2 id="channels-heading" className="text-3xl font-bold" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>RoyalX Casino Support Channels</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {channels.map((ch) => (
              <div key={ch.title} className="casino-card p-8 text-center flex flex-col">
                <div className="text-4xl mb-4">{ch.emoji}</div>
                <h3 className="font-bold text-base mb-3" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>{ch.title}</h3>
                <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "var(--text-muted)" }}>{ch.desc}</p>
                <a href={ch.href} className={ch.outline ? "btn-outline justify-center" : "btn-primary justify-center"} target={ch.href.startsWith("http") ? "_blank" : undefined} rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                  {ch.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM + FAQ */}
      <section className="py-24" style={{ background: "var(--bg-section)" }} aria-labelledby="form-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="section-label">Send a Message</span>
              <h2 id="form-heading" className="text-3xl font-bold mt-2 mb-2" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Get in Touch</h2>
              <p className="mb-8" style={{ color: "var(--text-muted)" }}>Fill out the form and our team will respond within 4 hours. For urgent issues, use Live Chat.</p>
              <ContactForm />
            </div>
            <div>
              <span className="section-label">Quick Answers</span>
              <h2 className="text-3xl font-bold mt-2 mb-2" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Common Support Questions</h2>
              <p className="mb-8" style={{ color: "var(--text-muted)" }}>Check here first — your answer may already be below.</p>
              <FaqAccordion faqs={contactFaqs} />
            </div>
          </div>
        </div>
      </section>

      {/* RESPONSE TIMES */}
      <section className="py-24" aria-labelledby="response-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="section-label">Our Promise</span>
            <h2 id="response-heading" className="text-3xl font-bold" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Support Response Time Guarantee</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {responseTimes.map((rt) => (
              <div key={rt.label} className="casino-card p-8 text-center">
                <div className="text-3xl font-bold mb-2" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>{rt.value}</div>
                <h4 className="font-bold text-sm mb-2" style={{ fontFamily: "var(--font-cinzel)", color: "#F0EAD6" }}>{rt.label}</h4>
                <p className="text-xs m-0" style={{ color: "var(--text-muted)" }}>{rt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
