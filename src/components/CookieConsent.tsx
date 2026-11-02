import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const KEY = "bb-cookie-consent";

/** GDPR consent banner. Stores the choice and forwards it to Google Consent Mode. */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setOpen(true);
  }, []);

  const choose = (value: "granted" | "denied") => {
    localStorage.setItem(KEY, value);
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    w.gtag?.("consent", "update", {
      ad_storage: value,
      ad_user_data: value,
      ad_personalization: value,
      analytics_storage: value,
    });
    setOpen(false);
  };

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--color-ink)]/10 bg-[var(--color-cream)]/95 backdrop-blur"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--color-ink)]/80">
          We use cookies, including those from Google AdSense, to personalise content and ads and
          to analyse our traffic. You can accept or decline non-essential cookies. Read our{" "}
          <Link to="/privacy" className="underline underline-offset-4">Privacy Policy</Link>.
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={() => choose("denied")}
            className="border border-[var(--color-ink)]/30 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
          >
            Decline
          </button>
          <button
            onClick={() => choose("granted")}
            className="bg-[var(--color-ink)] px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[var(--color-cream)] transition-opacity hover:opacity-90"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
