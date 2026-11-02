import { useEffect, useRef } from "react";

const PUBLISHER_ID = "ca-pub-2473507519700576";

type Variant = "header" | "sidebar" | "in-article";

/** Reserved heights per placement so the page never jumps while an ad loads (CLS). */
const SIZES: Record<Variant, string> = {
  header: "min-h-[100px] md:min-h-[90px]",
  sidebar: "min-h-[600px]",
  "in-article": "min-h-[280px]",
};

export function AdContainer({
  variant,
  slot,
  className = "",
}: {
  variant: Variant;
  slot: string;
  className?: string;
}) {
  const ref = useRef<HTMLModElement>(null);
  useEffect(() => {
    if (!ref.current || ref.current.getAttribute("data-adsbygoogle-status")) return;
    try {
      ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle ||= []).push({});
    } catch {
      /* ad blocker or script not loaded */
    }
  }, []);

  return (
    <aside aria-label="Advertisement" className={`w-full ${className}`}>
      <div className="mb-2 text-center text-[10px] uppercase tracking-[0.28em] text-[var(--color-taupe)]">
        Advertisement
      </div>
      <div className={`w-full overflow-hidden ${SIZES[variant]}`}>
        <ins
          ref={ref}
          className={`adsbygoogle block ${SIZES[variant]}`}
          style={{ display: "block" }}
          data-ad-client={PUBLISHER_ID}
          data-ad-slot={slot}
          data-ad-format={variant === "sidebar" ? "vertical" : "auto"}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
