"use client";
import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="casino-card p-8 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-cinzel)", color: "#D4AF37" }}>Message Sent!</h3>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Thank you for contacting RoyalX Casino. Our support team will respond within 4 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-xs font-bold tracking-wider uppercase mb-2" style={{ color: "var(--text-muted)", fontFamily: "var(--font-cinzel)" }}>
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none border focus:border-[#D4AF37] transition-colors duration-200"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--border)", color: "var(--text)" }}
          />
        </div>
        <div>
          <label htmlFor="mobile" className="block text-xs font-bold tracking-wider uppercase mb-2" style={{ color: "var(--text-muted)", fontFamily: "var(--font-cinzel)" }}>
            Mobile Number *
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            placeholder="03xxxxxxxxx"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none border focus:border-[#D4AF37] transition-colors duration-200"
            style={{ background: "var(--bg-subtle)", borderColor: "var(--border)", color: "var(--text)" }}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-xs font-bold tracking-wider uppercase mb-2" style={{ color: "var(--text-muted)", fontFamily: "var(--font-cinzel)" }}>
          Subject *
        </label>
        <select
          id="subject"
          name="subject"
          required
          className="w-full px-4 py-3 rounded-lg text-sm outline-none border focus:border-[#D4AF37] transition-colors duration-200"
          style={{ background: "var(--bg-subtle)", borderColor: "var(--border)", color: "var(--text)" }}
        >
          <option value="">Select a subject</option>
          <option value="deposit">Deposit Issue</option>
          <option value="withdrawal">Withdrawal Issue</option>
          <option value="account">Account Help</option>
          <option value="game">Game Issue</option>
          <option value="bonus">Bonus Query</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-bold tracking-wider uppercase mb-2" style={{ color: "var(--text-muted)", fontFamily: "var(--font-cinzel)" }}>
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Describe your issue or question..."
          className="w-full px-4 py-3 rounded-lg text-sm outline-none border focus:border-[#D4AF37] transition-colors duration-200 resize-none"
          style={{ background: "var(--bg-subtle)", borderColor: "var(--border)", color: "var(--text)" }}
        />
      </div>

      <button type="submit" className="btn-primary w-full justify-center py-4 text-sm">
        Send Message →
      </button>
    </form>
  );
}
