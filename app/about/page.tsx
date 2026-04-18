import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { team } from "@/lib/data";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { APK_URL } from "@/lib/config";

export const metadata: Metadata = buildMetadata({
  title:       "About RoyalX Casino | Pakistan's No.1 Real Money Gaming Platform",
  description: "Learn about RoyalX Casino — Pakistan's most trusted real money gaming platform. Our story, mission, values, expert team, and commitment to safe gaming.",
  keywords:    "about RoyalX Casino, RoyalX Casino history, trusted casino Pakistan, RoyalX mission, real money game Pakistan",
  path:        "/about",
});

const timeline = [
  { year: "2020 — Founded",     title: "RoyalX Casino Launches",                    desc: "RoyalX Casino goes live with 15 games and initial JazzCash integration. The platform reaches 20,000 registered players within the first 3 months." },
  { year: "2021 — Growth",      title: "EasyPaisa Integration & More Games",         desc: "EasyPaisa payments added alongside expanded game library. Teen Patti and Dragon Tiger become top games. Players grow to 80,000." },
  { year: "2022 — Expansion",   title: "Aviator & Crash Games Launch",               desc: "Crash-style games including Aviator launch to massive success. VIP programme introduced. Player base hits 200,000." },
  { year: "2023 — Scale",       title: "30+ Games & Referral Programme",             desc: "Game library expands to 30+ titles. Referral earning system launches. RoyalX reaches 300,000 players across Pakistan." },
  { year: "2024 — Recognition", title: "Best Pakistan Gaming App Award",             desc: "RoyalX Casino recognised as Pakistan's top real-money gaming app. Live dealer games added. 350,000 active players." },
  { year: "2026 — Today",       title: "400,000+ Players & V2.1 Launch",             desc: "RoyalX Casino now serves 400,000+ players with 30+ games, VIP rebates up to 10%, and V2.1 bringing new features and faster payments." },
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }, { name: "About", url: "/about" }])) }} />

      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="about-h1">
        <div className="max-w-6xl mx-auto px-6">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
          <h1 id="about-h1" className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>
            About RoyalX Casino
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
            Pakistan&apos;s No.1 real money gaming platform — built for Pakistani players, with Pakistani payment methods, and Urdu support.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-24" aria-labelledby="story-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">Our Story</span>
              <h2 id="story-heading" className="text-3xl font-bold mt-2 mb-5" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>
                How RoyalX Casino Was Built
              </h2>
              <p style={{ color: "var(--text-muted)" }}>
                RoyalX Casino was founded in <strong className="text-white">2020</strong> by a team passionate about giving Pakistani players access to a <strong className="text-white">safe, fast, and locally-adapted</strong> real money gaming platform.
              </p>
              <p style={{ color: "var(--text-muted)" }}>
                Most international gaming apps didn&apos;t support JazzCash or EasyPaisa, didn&apos;t offer Urdu, and had withdrawal processes that took days. We built RoyalX Casino to solve exactly these problems.
              </p>
              <p style={{ color: "var(--text-muted)" }}>
                Today, RoyalX Casino is trusted by over <strong className="text-white">400,000 players</strong> across Pakistan — with 30+ games, instant local payments, and 24/7 support in both English and Urdu.
              </p>
              <div className="border-l-2 pl-5 mt-6" style={{ borderColor: "#D4AF37", background: "rgba(212,175,55,0.04)", padding: "1rem 1.25rem", borderRadius: "0 8px 8px 0" }}>
                <p className="m-0 text-sm italic" style={{ color: "var(--text-muted)" }}>
                  <strong className="text-[#D4AF37] block mb-1">🏆 Our Core Belief</strong>
                  &quot;Every Pakistani player deserves a fair, fast, and safe gaming experience — paid in their own currency.&quot;
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "2020",  label: "Year Founded"   },
                { value: "400K+", label: "Active Players"  },
                { value: "30+",   label: "Casino Games"    },
                { value: "24/7",  label: "Support Hours"   },
              ].map((s) => (
                <div key={s.label} className="casino-card p-6 text-center">
                  <div className="text-3xl font-bold mb-1" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>{s.value}</div>
                  <div className="text-xs uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION / VISION / VALUES */}
      <section className="py-24" style={{ background: "var(--bg-section)" }} aria-labelledby="mission-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="section-label">What Drives Us</span>
            <h2 id="mission-heading" className="text-3xl font-bold" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Mission, Vision &amp; Values</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "🎯", title: "Our Mission", body: "To provide Pakistani players with a world-class real money gaming experience that is safe, instant, and fully localised — with JazzCash/EasyPaisa payments, Urdu language support, and games players already love." },
              { icon: "🔭", title: "Our Vision",  body: "To become the most trusted real money gaming platform across South Asia by 2030 — setting the standard for player safety, payment speed, and game quality." },
            ].map((item) => (
              <div key={item.title} className="casino-card p-8">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-base mb-3" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>{item.title}</h3>
                <p className="text-sm leading-relaxed m-0" style={{ color: "var(--text-muted)" }}>{item.body}</p>
              </div>
            ))}
            <div className="casino-card p-8">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="font-bold text-base mb-3" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Our Values</h3>
              <ul className="space-y-2 text-sm m-0" style={{ color: "var(--text-muted)" }}>
                {["Integrity — Transparent games, fair outcomes, no hidden fees","Security — Player data and funds always protected","Responsibility — Promoting safe and responsible gaming","Innovation — Constantly improving the player experience","Community — Respecting every player in our community"].map((v) => (
                  <li key={v} className="flex gap-2"><span style={{ color: "#D4AF37" }}>✦</span>{v}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24" aria-labelledby="timeline-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="section-label">Our Journey</span>
            <h2 id="timeline-heading" className="text-3xl font-bold" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>RoyalX Casino — A Timeline</h2>
            <div className="gold-divider" />
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="relative pl-8 border-l-2" style={{ borderImage: "linear-gradient(180deg, #D4AF37, transparent) 1" }}>
              {timeline.map((item) => (
                <div key={item.year} className="relative mb-10 last:mb-0">
                  <div className="absolute -left-[2.45rem] top-1 w-3 h-3 rounded-full" style={{ background: "#D4AF37", boxShadow: "0 0 10px rgba(212,175,55,0.5)" }} />
                  <div className="text-xs font-bold tracking-widest mb-1" style={{ color: "#D4AF37" }}>{item.year}</div>
                  <h4 className="font-bold text-base mb-1" style={{ fontFamily: "var(--font-cinzel)", color: "#F0EAD6" }}>{item.title}</h4>
                  <p className="text-sm m-0" style={{ color: "var(--text-muted)" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-24" style={{ background: "var(--bg-section)" }} aria-labelledby="team-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="section-label">The People Behind RoyalX</span>
            <h2 id="team-heading" className="text-3xl font-bold" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Meet the RoyalX Leadership Team</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="casino-card p-7 text-center" itemScope itemType="https://schema.org/Person">
                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl border" style={{ background: "linear-gradient(135deg,rgba(212,175,55,0.1),rgba(139,0,0,0.1))", borderColor: "var(--border)" }}>
                  {member.emoji}
                </div>
                <h4 className="font-bold text-sm mb-1" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }} itemProp="name">{member.name}</h4>
                <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--text-muted)" }} itemProp="jobTitle">{member.role}</div>
                <p className="text-xs leading-relaxed m-0" style={{ color: "var(--text-muted)" }} itemProp="description">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center" style={{ background: "var(--bg-dark)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Ready to Join RoyalX Casino?</h2>
          <p className="max-w-md mx-auto mb-8" style={{ color: "var(--text-muted)" }}>Join 400,000+ Pakistani players. Download free and claim your 100% welcome bonus today.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={APK_URL} className="btn-primary text-base px-8 py-4" download>⬇ Download Free APK</a>
            <a href="/contact" className="btn-outline text-base px-8 py-4">Contact Our Team</a>
          </div>
        </div>
      </section>
    </>
  );
}
