"use client";
import { useState, useRef, useCallback } from "react";

const slides = [
  {
    file:  "Royalxcasino-Games.webp",
    alt:   "Royal X Casino game lobby showing Teen Patti, Aviator, Dragon Tiger and more",
    title: "Game Lobby",
    desc:  "100+ real money games in one app",
  },
  {
    file:  "RoyalXcasino-Best-Games.webp",
    alt:   "Royal X Casino best games – slots, crash, card and live casino titles",
    title: "Best Games on Royal X Casino",
    desc:  "Top-rated titles played by 1M+ players",
  },
  {
    file:  "royalXcasino-Daily-Bonus.webp",
    alt:   "Royal X Casino daily bonus screen – login rewards and free chips Pakistan",
    title: "Daily Login Bonus",
    desc:  "Escalating rewards every consecutive day",
  },
  {
    file:  "Royal-xcasino-game-Leaderboard.webp",
    alt:   "Royal X Casino game leaderboard showing top players and prize rankings",
    title: "Game Leaderboard",
    desc:  "Compete and climb the prize leaderboard",
  },
  {
    file:  "Royalxcasino-Earning-Games.webp",
    alt:   "Royal X Casino earning games – win real PKR through gameplay Pakistan",
    title: "Earning Games",
    desc:  "Multiple ways to earn real money daily",
  },
  {
    file:  "royalxcasino-top-earning-platform.webp",
    alt:   "Royal X Casino – Pakistan's top real money earning platform 2026",
    title: "Pakistan's Top Earning Platform",
    desc:  "Trusted by 1M+ players across Pakistan",
  },
];

export function ScreenshotScroller() {
  const [current, setCurrent]   = useState(0);
  const [animating, setAnimating] = useState(false);
  const [dir, setDir]             = useState<"left" | "right" | null>(null);
  const touchStartX               = useRef<number | null>(null);

  const navigate = useCallback((direction: "left" | "right") => {
    if (animating) return;
    setDir(direction);
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) =>
        direction === "right"
          ? c === slides.length - 1 ? 0 : c + 1
          : c === 0 ? slides.length - 1 : c - 1
      );
      setAnimating(false);
      setDir(null);
    }, 280);
  }, [animating]);

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd   = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) navigate(diff > 0 ? "right" : "left");
    touchStartX.current = null;
  };

  const slideStyle: React.CSSProperties = animating
    ? { transform: dir === "right" ? "translateX(-50px)" : "translateX(50px)", opacity: 0, transition: "transform 0.28s ease, opacity 0.28s ease", willChange: "transform, opacity" }
    : { transform: "translateX(0)", opacity: 1, transition: "transform 0.28s ease, opacity 0.28s ease", willChange: "transform, opacity" };

  return (
    <div className="flex flex-col items-center gap-5 w-full" role="region" aria-label="App screenshots carousel" aria-roledescription="carousel">
      <div
        className="relative w-full select-none"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Prev */}
        <button
          type="button"
          aria-label="Previous screenshot"
          onClick={() => navigate("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          style={{ background: "var(--bg-card)", borderColor: "var(--gold)", color: "var(--gold)", boxShadow: "0 0 14px rgba(212,175,55,0.2)" }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Slide */}
        <div
          className="mx-12 overflow-hidden rounded-2xl border"
          style={{ background: "var(--bg-card)", borderColor: "rgba(212,175,55,0.18)" }}
          aria-live="polite"
          aria-atomic="true"
        >
          <div style={slideStyle}>
            <img
              src={`/images/${slides[current].file}`}
              alt={slides[current].alt}
              title={slides[current].title}
              className="w-full object-cover object-center block"
              style={{ borderBottom: "1px solid rgba(212,175,55,0.12)" }}
              loading={current === 0 ? "eager" : "lazy"}
              decoding="async"
              width={600}
              height={400}
            />
            <div className="px-5 py-4 text-center" style={{ background: "var(--bg-subtle)" }}>
              <p className="text-sm font-bold tracking-widest uppercase mb-1" style={{ color: "var(--gold)", fontFamily: "var(--font-cinzel)" }}>
                {slides[current].title}
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{slides[current].desc}</p>
            </div>
          </div>
        </div>

        {/* Next */}
        <button
          type="button"
          aria-label="Next screenshot"
          onClick={() => navigate("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          style={{ background: "var(--bg-card)", borderColor: "var(--gold)", color: "var(--gold)", boxShadow: "0 0 14px rgba(212,175,55,0.2)" }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex gap-2" role="tablist" aria-label="Screenshot navigation">
        {slides.map((slide, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === current}
            aria-label={`View ${slide.title}`}
            onClick={() => { if (!animating) setCurrent(i); }}
            className="rounded-full transition-all duration-300 hover:opacity-100"
            style={{
              width:      i === current ? "24px" : "8px",
              height:     "8px",
              background: i === current ? "var(--gold)" : "rgba(212,175,55,0.28)",
            }}
          />
        ))}
      </div>

      <p className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-cinzel)" }}>
        {current + 1} / {slides.length}
      </p>
    </div>
  );
}
