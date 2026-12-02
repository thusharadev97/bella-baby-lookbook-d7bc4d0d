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
  className = "",
}: {
  variant: Variant;
  className?: string;
}) {
  const ref = useRef<HTMLModElement>(null);
  const requested = useRef(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || element.clientWidth === 0 || requested.current) return;
      if (element.getAttribute("data-adsbygoogle-status")) return;
      requested.current = true;
      try {
        ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle ||= []).push({});
      } catch {
        /* ad blocker or script not loaded */
      }
      observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-label="Advertisement" className={`w-full ${className}`}>
      <div className="mb-2 text-center text-[10px] uppercase tracking-[0.28em] text-[var(--color-taupe)]">
        Advertisement
      </div>
      <div className={`w-full overflow-hidden ${SIZES[variant]}`}>
        <ins
          ref={ref}
          className={`adsbygoogle block ${SIZES[variant]}`}
          data-ad-client={PUBLISHER_ID}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
