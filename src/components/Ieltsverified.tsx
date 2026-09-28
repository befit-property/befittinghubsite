import { useEffect, useRef, useState } from "react";
import { ActionLink } from "@/components/ui/action";
import { track } from "@/lib/analytics";

/** Flips to true once, the first time the element scrolls into view. */
function useInViewOnce<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
      if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export function IeltsVerified() {
  const { ref, inView } = useInViewOnce<HTMLElement>();

  return (
    <section
      ref={ref}
      data-in={inView}
      aria-labelledby="ielts-verified-heading"
      className="ivc relative isolate overflow-hidden bg-surface text-surface-foreground"
    >
      {/* Hairline that draws across the top, continuing from the hero */}
      <span
        aria-hidden="true"
        className="ivc-line absolute left-0 top-0 h-px w-full origin-left bg-primary"
      />

      {/* Soft glow behind the seal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="container-hub grid items-center gap-10 py-16 md:grid-cols-[auto_1fr] md:gap-16 md:py-20">
        {/* The seal: the one memorable element */}
        <div className="relative mx-auto h-48 w-48 sm:h-56 sm:w-56">
          <span
            aria-hidden="true"
            className="ivc-ping absolute inset-4 rounded-full border border-primary/50"
          />
          <svg
            viewBox="0 0 200 200"
            className="h-full w-full"
            role="img"
            aria-label="IELTS verified centre seal"
          >
            <defs>
              <path
                id="ivc-ring"
                d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
              />
            </defs>

            {/* Rotating text ring */}
            <g className="ivc-spin" style={{ transformOrigin: "100px 100px" }}>
              <text
                className="fill-primary"
                style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.22em" }}
              >
                <textPath href="#ivc-ring" startOffset="0">
                  IELTS VERIFIED CENTRE • BEFITTING HUB • LAGOS •
                </textPath>
              </text>
            </g>

            {/* Static rings */}
            <circle cx="100" cy="100" r="58" className="fill-none stroke-primary/40" strokeWidth="1" />
            <circle cx="100" cy="100" r="48" className="fill-primary/10 stroke-primary" strokeWidth="1.5" />

            {/* Check mark that draws itself */}
            <path
              className="ivc-check fill-none stroke-primary"
              d="M78 102 L94 118 L124 84"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
            />
          </svg>
        </div>

        {/* Copy */}
        <div className="max-w-2xl">
          <h2
            id="ielts-verified-heading"
            className="ivc-rise font-display text-3xl font-bold leading-tight sm:text-4xl"
            style={{ ["--d" as string]: "0.9s" }}
          >
            We are now an approved IELTS test centre.
          </h2>
          <p
            className="ivc-rise mt-4 text-base leading-relaxed text-surface-foreground/80 sm:text-lg"
            style={{ ["--d" as string]: "1.1s" }}
          >
            Befitting Hub has been approved to host IELTS candidates, so you can prepare, sit
            your test and move on with your plans in a setting built for the job.
          </p>
          <div className="ivc-rise mt-7" style={{ ["--d" as string]: "1.3s" }}>
            <ActionLink
              href="#contact"
              size="lg"
              onClick={() => track("book_enquire_clicked", { source: "ielts_verified" })}
            >
              Enquire about our Space
            </ActionLink>
          </div>
        </div>
      </div>

      <style>{`
        .ivc-line { transform: scaleX(0); }
        .ivc-check { stroke-dasharray: 1; stroke-dashoffset: 1; }
        .ivc-rise { opacity: 0; transform: translateY(14px); }
        .ivc-ping { opacity: 0; }

        .ivc[data-in="true"] .ivc-line {
          transform: scaleX(1);
          transition: transform 1.2s cubic-bezier(.22,.8,.3,1);
        }
        .ivc[data-in="true"] .ivc-check {
          animation: ivc-draw .7s .35s cubic-bezier(.6,.05,.3,1) forwards;
        }
        .ivc[data-in="true"] .ivc-ping {
          animation: ivc-ping 1.4s 1s ease-out 2;
        }
        .ivc[data-in="true"] .ivc-rise {
          animation: ivc-rise .7s var(--d, .9s) cubic-bezier(.22,.8,.3,1) forwards;
        }
        .ivc-spin { animation: ivc-spin 40s linear infinite; }

        @keyframes ivc-draw { to { stroke-dashoffset: 0; } }
        @keyframes ivc-rise { to { opacity: 1; transform: none; } }
        @keyframes ivc-spin { to { transform: rotate(360deg); } }
        @keyframes ivc-ping {
          0%   { opacity: .7; transform: scale(1); }
          100% { opacity: 0;  transform: scale(1.45); }
        }

        @media (prefers-reduced-motion: reduce) {
          .ivc-line { transform: scaleX(1); transition: none !important; }
          .ivc-check { stroke-dashoffset: 0; animation: none !important; }
          .ivc-rise { opacity: 1; transform: none; animation: none !important; }
          .ivc-ping { display: none; }
          .ivc-spin { animation: none; }
        }
      `}</style>
    </section>
  );
}