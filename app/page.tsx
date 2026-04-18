import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, faqSchema, breadcrumbSchema, softwareApplicationSchema, howToSchema } from "@/lib/seo";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ScreenshotScroller } from "@/components/ui/ScreenshotScroller";
import { APK_URL } from "@/lib/config";

export const dynamic = "force-static";

export const metadata: Metadata = buildMetadata({
  title:       "Royal X Casino APK – Pakistan's No.1 Real Money Game 2026 | Download Free",
  description: "Download Royal X Casino APK for Android & iOS. Play 100+ games — Teen Patti, Aviator, Dragon Tiger, Slots & more. Win real money with instant Easypaisa & JazzCash withdrawals. 1M+ players.",
  keywords:    "Royal X Casino, Royal X Casino APK download, real money game Pakistan, Teen Patti Pakistan, Aviator game Pakistan, Dragon Tiger Pakistan, JazzCash game, EasyPaisa game, online casino Pakistan 2026, Royal X Casino redeem code",
  path:        "/",
});

const homeFaqs = [
  { question: "What is Royal X Casino?",                          answer: "Royal X Casino is a free online gaming app for Pakistani players offering 100+ real money games including slots, poker, teen patti, and live casino. Players earn real cash through gameplay and referrals, with instant withdrawals via Easypaisa, JazzCash, and bank transfers." },
  { question: "How do I download Royal X Casino APK?",            answer: "Visit the official website and tap Download. Save the APK to your Android device, enable installation from unknown sources in Settings, then open the file and follow the prompts. The entire process takes under two minutes." },
  { question: "Is Royal X Casino on Google Play Store?",          answer: "No. Royal X Casino is not on Google Play Store due to real-money gaming policies. Download the official APK directly from this website for the safe, verified version." },
  { question: "Can I play Royal X Casino on iOS?",                answer: "Yes. The iOS version is available through the official website. Visit the download page and follow the iOS-specific installation instructions." },
  { question: "What payment methods does Royal X Casino support?", answer: "The platform supports Easypaisa, JazzCash, bank transfers, and USDT cryptocurrency. Deposits are instant and most withdrawals complete within 5–30 minutes." },
  { question: "What bonuses does Royal X Casino offer?",           answer: "Players receive a welcome bonus on registration, daily login bonuses, free spins, referral commissions up to 30%, VIP tier perks, Lucky Draw jackpots, and exclusive redeem code bonuses." },
  { question: "How does the referral program work?",               answer: "Share your unique invite code. When friends register, link your referral ID, and deposit funds, you earn up to 30% rebate on their gaming activity. Commissions credit to your account daily." },
  { question: "Is Royal X Casino safe?",                           answer: "Yes. The platform uses SSL encryption, RNG-certified games, and advanced fraud detection. Royal X Casino holds a valid operating license and protects all player data under strict privacy protocols." },
  { question: "What is a Royal X Casino redeem code?",             answer: "A redeem code is an alphanumeric code that unlocks free bonuses, chips, and VIP perks. Follow Royal X Casino's official social channels and Telegram group for the latest codes." },
  { question: "Can I become a Royal X Casino agent?",              answer: "Yes. The agent program lets you earn commissions by referring new players. You receive a unique referral link, a dedicated earnings dashboard, and increasing commission rates as your network grows." },
];

const gameCategories = [
  { cat: "Slot Games",          games: "Money Mania, Rising Fortunes, Rampage Buffalo, Jungle Tiger, Fortune Gems",  why: "Progressive jackpots, free spin bonuses" },
  { cat: "Card Games",          games: "Teen Patti, Poker, Blackjack, Baccarat, Rummy",                              why: "Skill-based gameplay, multiplayer tables" },
  { cat: "Live Casino",         games: "Dragon Tiger, Roulette, Sic Bo, Live Baccarat",                              why: "Real-time dealers, HD video streaming" },
  { cat: "Crash & Quick Games", games: "Crash, Aviator, Plinko, Mines, Limbo",                                       why: "Fast rounds, high-multiplier wins" },
  { cat: "Sports & Virtual",    games: "Cricket Battle, Horse Racing, Sabong",                                        why: "Live sports betting, virtual simulations" },
  { cat: "Casual Games",        games: "Color Game, Zoo Roulette, Toss a Coin, Direction Bounty",                    why: "Easy rules, perfect for beginners" },
];

const payments = [
  { method: "Easypaisa",     deposit: "Instant",  withdrawal: "5–15 min",  min: "Rs. 100" },
  { method: "JazzCash",      deposit: "Instant",  withdrawal: "5–15 min",  min: "Rs. 100" },
  { method: "Bank Transfer", deposit: "1–5 min",  withdrawal: "15–60 min", min: "Rs. 500" },
  { method: "USDT",          deposit: "1–3 min",  withdrawal: "5–30 min",  min: "~Rs. 500" },
];

export default function HomePage() {
  return (
    <>
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(homeFaqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", url: "/" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema(APK_URL)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema()) }} />

      {/* ── HERO ── */}
      <section
        className="pt-32 pb-20 border-b relative overflow-hidden"
        style={{ borderColor: "var(--line)" }}
        aria-labelledby="hero-h1"
      >
        {/* Background splash image */}
        <img
          src="/images/Royalx-casino-Game-Apk.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ opacity: 0.35, userSelect: "none", pointerEvents: "none" }}
        />
        {/* Dark gradient overlay for text contrast */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(13,13,18,0.3) 0%, rgba(13,13,18,0.55) 50%, rgba(13,13,18,0.88) 100%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <p className="label mb-4">Pakistan&apos;s No.1 Real Money Gaming Platform</p>
          <h1
            id="hero-h1"
            className="text-4xl sm:text-5xl md:text-6xl font-black mb-5 leading-tight"
            style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}
          >
            Royal X Casino
          </h1>
          <p className="text-lg md:text-xl font-bold mb-3" style={{ color: "var(--text)" }}>
            Play &amp; Win Real Cash in Pakistan
          </p>
          <p className="text-base mb-8 max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
            100+ games — Teen Patti, Aviator, Dragon Tiger, Slots &amp; more. Instant withdrawals via Easypaisa &amp; JazzCash. Over 1,000,000 active players.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <a
              href={APK_URL}
              className="gold-cta inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold transition-colors duration-200"
              style={{ color: "#0D0D12", fontFamily: "var(--font-cinzel)" }}
              aria-label="Download Royal X Casino APK"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M10 2a.75.75 0 01.75.75v8.69l2.22-2.22a.75.75 0 111.06 1.06l-3.5 3.5a.75.75 0 01-1.06 0l-3.5-3.5a.75.75 0 111.06-1.06l2.22 2.22V2.75A.75.75 0 0110 2zm-3 13a.75.75 0 000 1.5h6a.75.75 0 000-1.5H7z" clipRule="evenodd" />
              </svg>
              Download APK — Free
            </a>
          </div>
          <p className="text-sm" style={{ color: "var(--text-3)" }}>
            1M+ Players &nbsp;·&nbsp; 100+ Games &nbsp;·&nbsp; 4.8★ Rating &nbsp;·&nbsp; Free to download &nbsp;·&nbsp; 18+ only
          </p>
        </div>
        </section>

      {/* ── WHAT IS ROYAL X CASINO ── */}
      <section className="py-16 border-b" style={{ borderColor: "var(--line)" }} aria-labelledby="what-is-h2">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">About the Platform</p>
            <h2 id="what-is-h2" className="text-2xl md:text-3xl font-bold mt-3" style={{ color: "var(--text)" }}>
              What Is Royal X Casino?
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-2)" }}>
                Royal X Casino is a free-to-download online casino app built for Pakistani players who want to earn real money through gaming. The platform hosts <strong style={{ color: "var(--text)" }}>100+ games</strong> across six categories — slots, live casino, card games, sports betting, casual games, and skill-based challenges — and supports secure transactions via <strong style={{ color: "var(--text)" }}>Easypaisa</strong>, <strong style={{ color: "var(--text)" }}>JazzCash</strong>, and direct bank transfers.
              </p>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-2)" }}>
                Every game features HD graphics, certified random number generation (RNG), and SSL-encrypted data protection. Players compete in poker, teen patti, blackjack, baccarat, roulette, crash games, and themed slot machines — each with transparent payout structures and fair-play guarantees.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>
                What separates Royal X Casino from competing platforms is the combination of a lightweight app (under 10 MB), an intuitive interface designed for first-time users, and a robust reward system that distributes daily login bonuses, weekly promotions, and a tiered VIP program. Minimum withdrawal is just <strong style={{ color: "var(--text)" }}>Rs. 100</strong> with same-day processing available around the clock.
              </p>
            </div>
            <img
              src="/images/RoyalxCasino-App.webp"
              alt="Royal X Casino app interface showing game lobby, bonuses and withdrawal screen Pakistan"
              title="Royal X Casino App"
              className="w-full rounded-xl border"
              style={{ borderColor: "var(--line)" }}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ── */}
      <section className="py-16 border-b" style={{ background: "var(--bg-alt)", borderColor: "var(--line)" }} aria-labelledby="why-h2">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">Why Choose Us</p>
            <h2 id="why-h2" className="text-2xl md:text-3xl font-bold mt-3 mb-3" style={{ color: "var(--text)" }}>
              Why Pakistani Players Choose Royal X Casino in 2026
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
              The real money gaming market in Pakistan has grown rapidly. Players demand transparency, fast payouts, and genuine variety. Royal X Casino delivers on all three.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              { title: "100+ Game Titles",        desc: "Slots, live casino, card games, crash games, sports betting, and casual games — all in one app." },
              { title: "Instant Withdrawals",     desc: "Easypaisa, JazzCash, bank transfer, and USDT. Withdrawals process in minutes. Minimum Rs. 100." },
              { title: "Daily Bonuses",           desc: "Login every day to collect escalating rewards. Weekly prize pools worth millions of PKR." },
              { title: "30% Referral Commission", desc: "Earn up to 30% rebate on every friend's gaming activity, credited to your account daily." },
              { title: "SSL Secured & Licensed",  desc: "256-bit SSL encryption, RNG-certified games, and a valid operating license for fair play." },
              { title: "Zero Ads",                desc: "Royal X Casino is completely ad-free. The focus stays entirely on gameplay and earning." },
            ].map((f) => (
              <li key={f.title} className="text-sm" style={{ color: "var(--text-2)" }}>
                <strong style={{ color: "var(--text)" }}>{f.title} —</strong> {f.desc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── DOWNLOAD GUIDE ── */}
      <section className="py-16 border-b" id="download" style={{ borderColor: "var(--line)" }} aria-labelledby="download-h2">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">Installation Guide</p>
            <h2 id="download-h2" className="text-2xl md:text-3xl font-bold mt-3 mb-3" style={{ color: "var(--text)" }}>
              How to Download and Install Royal X Casino APK
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
              Royal X Casino APK is not on Google Play Store due to real-money gaming policies. Download safely from this website in under two minutes.{" "}
              <Link href="/blog/download-royalx-casino-apk" style={{ color: "var(--gold)", textDecoration: "underline", textUnderlineOffset: "3px" }}>Full APK guide →</Link>
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <ol className="space-y-3 mb-8">
                {[
                  { title: "Tap Download",          desc: "Tap the Download button on this page to save the Royal X Casino APK to your device." },
                  { title: "Enable Unknown Sources", desc: "Open Settings → Security → enable 'Install from Unknown Sources' for your browser." },
                  { title: "Open File Manager",      desc: "Navigate to the Downloads folder, locate the APK file, and tap it." },
                  { title: "Install",                desc: "Follow on-screen prompts. Installation completes in under 15 seconds." },
                  { title: "Register & Play",        desc: "Create your free account, deposit via Easypaisa or JazzCash, and claim your welcome bonus." },
                ].map((s, i) => (
                  <li key={s.title} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-2)" }}>
                    <span className="text-xs font-black flex-shrink-0 w-6 pt-0.5" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>
                      0{i + 1}
                    </span>
                    <span><strong style={{ color: "var(--text)" }}>{s.title} —</strong> {s.desc}</span>
                  </li>
                ))}
              </ol>
              <p className="text-xs" style={{ color: "var(--text-3)" }}>
                Always download from the official website to avoid modified APK files that may compromise your security.
              </p>
            </div>
            <img
              src="/images/Royalxcasino-Download.webp"
              alt="Royal X Casino APK download and installation guide on Android Pakistan"
              title="Royal X Casino Download Guide"
              className="w-full rounded-xl border"
              style={{ borderColor: "var(--line)" }}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* ── REGISTER / LOGIN ── */}
      <section className="py-16 border-b" style={{ background: "var(--bg-alt)", borderColor: "var(--line)" }} aria-labelledby="register-h2">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">Account Setup</p>
            <h2 id="register-h2" className="text-2xl md:text-3xl font-bold mt-3" style={{ color: "var(--text)" }}>
              How to Register and Login on Royal X Casino
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <p className="text-sm font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}>Create Your Account</p>
              <ol className="space-y-2.5">
                {["Open the Royal X Casino app after installation.", "Tap the Register button on the main screen.", "Enter your phone number, email address, and a strong password.", "Verify your account using the OTP sent to your number.", "Your account is ready — deposit and start playing."].map((s, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-2)" }}>
                    <span className="text-xs font-black flex-shrink-0 w-4 pt-0.5" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>{i + 1}.</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="text-sm font-bold mb-4" style={{ fontFamily: "var(--font-cinzel)", color: "var(--gold)" }}>Login to Your Account</p>
              <ol className="space-y-2.5">
                {["Open the Royal X Casino app.", "Tap Login on the homepage.", "Enter your registered phone number or email and password.", "Tap Sign In to access the game lobby instantly.", "Forgot password? Use OTP recovery on the login screen."].map((s, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-2)" }}>
                    <span className="text-xs font-black flex-shrink-0 w-4 pt-0.5" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>{i + 1}.</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCREENSHOTS ── */}
      <section className="py-16 border-b" style={{ borderColor: "var(--line)" }} aria-labelledby="screenshots-h2">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">App Preview</p>
            <h2 id="screenshots-h2" className="text-2xl font-bold mt-3" style={{ color: "var(--text)" }}>
              Royal X Casino — App Screenshots
            </h2>
          </div>
          <ScreenshotScroller />
        </div>
      </section>

      {/* ── GAMES ── */}
      <section className="py-16 border-b" style={{ background: "var(--bg-alt)", borderColor: "var(--line)" }} aria-labelledby="games-h2">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">Game Library</p>
            <h2 id="games-h2" className="text-2xl md:text-3xl font-bold mt-3 mb-3" style={{ color: "var(--text)" }}>
              Popular Games Available on Royal X Casino
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
              100+ premium titles across 6 categories — Slots, Live Casino, Card Games, Crash Games, Sports Betting, and Casual Games. Real stakes, real rewards, certified fair play on every title.{" "}
              <Link href="/blog/top-royalx-casino-games" style={{ color: "var(--gold)", textDecoration: "underline", textUnderlineOffset: "3px" }}>See top 5 games →</Link>
            </p>
          </div>
          <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--line)" }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm" aria-label="Royal X Casino game categories">
                <thead>
                  <tr style={{ background: "var(--bg-subtle)", borderBottom: "1px solid var(--line)" }}>
                    {["Category", "Top Games", "Why Players Love It"].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gameCategories.map((cat, i) => (
                    <tr key={cat.cat} style={{ background: i % 2 === 0 ? "var(--bg-card)" : "var(--bg)", borderBottom: "1px solid var(--line)" }}>
                      <td className="px-5 py-3.5 font-bold whitespace-nowrap text-xs" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>{cat.cat}</td>
                      <td className="px-5 py-3.5 text-xs" style={{ color: "var(--text-2)" }}>{cat.games}</td>
                      <td className="px-5 py-3.5 text-xs" style={{ color: "var(--text-2)" }}>{cat.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── BONUSES ── */}
      <section className="py-16 border-b" style={{ borderColor: "var(--line)" }} aria-labelledby="bonus-h2">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">Rewards</p>
            <h2 id="bonus-h2" className="text-2xl md:text-3xl font-bold mt-3 mb-3" style={{ color: "var(--text)" }}>
              Royal X Casino Bonuses, Rewards &amp; Redeem Codes
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
              Royal X Casino rewards players at every stage — from registration through every login, referral, and VIP milestone.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <img
              src="/images/RoyalX-Casino-Welcome-bonus.webp"
              alt="Royal X Casino welcome bonus and rewards screen Pakistan"
              title="Royal X Casino Welcome Bonus"
              className="w-full rounded-xl border"
              style={{ borderColor: "var(--line)" }}
              loading="lazy"
              decoding="async"
            />
            <ul className="space-y-3">
              {[
                { title: "Welcome Bonus",        desc: "Sign-up bonus funds credited instantly on registration. No deposit required to claim." },
                { title: "Daily Login Bonus",    desc: "Log in every day for escalating rewards. More consecutive days = bigger daily bonus." },
                { title: "Free Spins",           desc: "Earn free spins through promotions, events, and VIP milestones. Win without your own bets." },
                { title: "Redeem Codes",         desc: "Enter official codes to unlock exclusive bonuses and VIP perks. Check Telegram for latest codes." },
                { title: "VIP Tier Rewards",     desc: "Higher VIP level unlocks bigger bonuses, higher limits, and priority customer support." },
                { title: "Lucky Draw (10M PKR)", desc: "Purchase tickets for a chance at jackpots up to 10 million PKR. Draws twice monthly." },
              ].map((b) => (
                <li key={b.title} className="text-sm" style={{ color: "var(--text-2)" }}>
                  <strong style={{ color: "var(--text)" }}>{b.title} —</strong> {b.desc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── HOW TO EARN ── */}
      <section className="py-16 border-b" style={{ background: "var(--bg-alt)", borderColor: "var(--line)" }} aria-labelledby="earn-h2">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">Earning Pathways</p>
            <h2 id="earn-h2" className="text-2xl md:text-3xl font-bold mt-3 mb-3" style={{ color: "var(--text)" }}>
              How to Earn Real Money on Royal X Casino
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
              Multiple legitimate earning pathways. No gaming experience required — the platform rewards strategy, consistency, and social sharing equally.{" "}
              <Link href="/blog/royalx-casino-tips" style={{ color: "var(--gold)", textDecoration: "underline", textUnderlineOffset: "3px" }}>Read winning tips →</Link>
            </p>
          </div>
          <ul className="space-y-3">
            {[
              { title: "Play & Win",      desc: "Deposit funds, play your preferred games, and withdraw winnings instantly." },
              { title: "Refer & Earn",    desc: "Share your invite code and earn up to 30% commission on every friend's activity." },
              { title: "Daily Bonuses",   desc: "Collect login rewards, free spins, and promo bonuses every single day." },
              { title: "Lucky Draw",      desc: "Buy tickets for jackpots worth millions of PKR. Draws run twice monthly." },
              { title: "Become an Agent", desc: "Promote Royal X Casino and earn commission on every player you bring." },
              { title: "VIP Rewards",     desc: "Climb VIP tiers to unlock higher bonuses, faster withdrawals, and tournament access." },
            ].map((m) => (
              <li key={m.title} className="text-sm" style={{ color: "var(--text-2)" }}>
                <strong style={{ color: "var(--text)" }}>{m.title} —</strong> {m.desc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── AGENT PROGRAM ── */}
      <section className="py-16 border-b" style={{ borderColor: "var(--line)" }} aria-labelledby="agent-h2">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">Agent Program</p>
            <h2 id="agent-h2" className="text-2xl md:text-3xl font-bold mt-3" style={{ color: "var(--text)" }}>
              Become a Royal X Casino Agent
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-2)" }}>
                The Royal X Casino agent program lets active users earn passive income by recruiting new players. As an agent, you receive a unique referral link and earn commissions on every registration and transaction made through it.
              </p>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-2)" }}>
                Agents access a dedicated dashboard to track referrals, monitor earnings, and manage their network. The more players you bring, the higher your commission tier climbs — up to <strong style={{ color: "var(--text)" }}>30% daily rebate</strong>.
              </p>
              <ul className="space-y-2 mb-8 text-sm" style={{ color: "var(--text-2)" }}>
                <li><strong style={{ color: "var(--text)" }}>Unique Referral Link —</strong> Your own invite code to share with friends and across social media.</li>
                <li><strong style={{ color: "var(--text)" }}>Dedicated Dashboard —</strong> Track referrals, monitor daily earnings, manage your network in real time.</li>
                <li><strong style={{ color: "var(--text)" }}>Up to 30% Commission —</strong> Earn up to 30% rebate on every player&apos;s gaming activity and recharges — paid daily.</li>
                <li><strong style={{ color: "var(--text)" }}>Tiered Commission Rates —</strong> The more players you bring, the higher your commission tier and the more you earn.</li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <img
                src="/images/Royal-x-Casino-Share-and-Earn.webp"
                alt="Royal X Casino share and earn referral program Pakistan"
                title="Royal X Casino Share and Earn"
                className="w-full rounded-xl border"
                style={{ borderColor: "var(--line)" }}
                loading="lazy"
                decoding="async"
              />
              <img
                src="/images/royalxcasino-refer-earn.webp"
                alt="Royal X Casino refer and earn program – 30% commission Pakistan"
                title="Royal X Casino Refer and Earn"
                className="w-full rounded-xl border"
                style={{ borderColor: "var(--line)" }}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── PAYMENTS ── */}
      <section className="py-16 border-b" style={{ background: "var(--bg-alt)", borderColor: "var(--line)" }} aria-labelledby="payments-h2">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">Payments</p>
            <h2 id="payments-h2" className="text-2xl md:text-3xl font-bold mt-3 mb-3" style={{ color: "var(--text)" }}>
              Deposit and Withdrawal Methods
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
              Supports the payment methods Pakistani players actually use. Every transaction is SSL-encrypted.{" "}
              <Link href="/blog/royalx-casino-deposit-and-withdrawal" style={{ color: "var(--gold)", textDecoration: "underline", textUnderlineOffset: "3px" }}>Full payments guide →</Link>
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--line)" }}>
              <table className="w-full text-sm" aria-label="Payment methods">
                <thead>
                  <tr style={{ background: "var(--bg-subtle)", borderBottom: "1px solid var(--line)" }}>
                    {["Method", "Deposit", "Withdrawal", "Minimum"].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wider" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p, i) => (
                    <tr key={p.method} style={{ background: i % 2 === 0 ? "var(--bg-card)" : "var(--bg)", borderBottom: "1px solid var(--line)" }}>
                      <td className="px-5 py-3.5 font-bold text-xs" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>{p.method}</td>
                      <td className="px-5 py-3.5 text-xs" style={{ color: "#4ade80" }}>{p.deposit}</td>
                      <td className="px-5 py-3.5 text-xs" style={{ color: "var(--text-2)" }}>{p.withdrawal}</td>
                      <td className="px-5 py-3.5 text-xs font-semibold" style={{ color: "var(--text)" }}>{p.min}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <img
              src="/images/Royalx-Casino-Desposit.webp"
              alt="Royal X Casino deposit screen – Easypaisa and JazzCash payment options Pakistan"
              title="Royal X Casino Deposit"
              className="w-full rounded-xl border"
              style={{ borderColor: "var(--line)" }}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* ── SAFETY ── */}
      <section className="py-16 border-b" style={{ borderColor: "var(--line)" }} aria-labelledby="safety-h2">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-8">
            <p className="label">Trust &amp; Safety</p>
            <h2 id="safety-h2" className="text-2xl md:text-3xl font-bold mt-3 mb-3" style={{ color: "var(--text)" }}>
              Is Royal X Casino Safe and Legit?
            </h2>
            <p className="text-sm max-w-xl mx-auto" style={{ color: "var(--text-2)" }}>
              Trusted by over one million active users through a commitment to security, fair play, and transparent practices.{" "}
              <Link href="/blog/royalx-casino-safety-in-pakistan" style={{ color: "var(--gold)", textDecoration: "underline", textUnderlineOffset: "3px" }}>Read safety review →</Link>
            </p>
          </div>
          <ul className="space-y-3">
            {[
              { title: "Licensed Operations",  desc: "Valid operating license. Follows gaming regulations to protect every player." },
              { title: "SSL Encryption",        desc: "Every transaction travels through 256-bit SSL — the same standard used by banks." },
              { title: "RNG-Certified Games",   desc: "Certified Random Number Generation eliminates any possibility of manipulation." },
              { title: "Fraud Detection",       desc: "Advanced systems monitor transactions in real time to prevent unauthorized activity." },
              { title: "Privacy Protection",    desc: "Player personal and financial data remains strictly confidential at all times." },
              { title: "24/7 Support",          desc: "Dedicated team available via live chat, WhatsApp, email, and social media." },
            ].map((s) => (
              <li key={s.title} className="text-sm" style={{ color: "var(--text-2)" }}>
                <strong style={{ color: "var(--text)" }}>{s.title} —</strong> {s.desc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 border-b" style={{ background: "var(--bg-alt)", borderColor: "var(--line)" }} aria-labelledby="faq-h2">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="label">FAQ</p>
            <h2 id="faq-h2" className="text-2xl md:text-3xl font-bold mt-3 mb-3" style={{ color: "var(--text)" }}>
              Frequently Asked Questions About Royal X Casino
            </h2>
            <p className="text-sm" style={{ color: "var(--text-2)" }}>
              Everything you need to know before you download and play.
            </p>
          </div>
          <FaqAccordion faqs={homeFaqs} />
        </div>
      </section>

    </>
  );
}
