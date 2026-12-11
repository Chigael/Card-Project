import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
} from "react";
import type { CSSProperties, Ref } from "react";
import { SOCIAL_ICONS } from "./constants";
import type { Data } from "./types";

type AmbassadorCardProps = {
  data: Data;
  avatar?: string;
};

export const AmbassadorCard = forwardRef<
  HTMLDivElement,
  AmbassadorCardProps
>(function AmbassadorCard(
  { data, avatar },
  ref: Ref<HTMLDivElement>,
) {
  const localRef = useRef<HTMLDivElement | null>(null);

  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      localRef.current = node;

      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        (
          ref as { current: HTMLDivElement | null }
        ).current = node;
      }
    },
    [ref],
  );

  /* Keep every element proportional to the card width. */

  useEffect(() => {
    const node = localRef.current;

    if (!node) return;

    const updateUnit = () => {
      node.style.setProperty("--u", `${node.clientWidth / 100}px`);
    };

    updateUnit();

    const observer = new ResizeObserver(updateUnit);

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={setRefs}
      id="ambassador-card"
      className="relative mx-auto aspect-[4/5] w-full max-w-[480px] overflow-hidden shadow-[0_25px_70px_rgba(75,37,26,0.20)]"
      style={
        {
          "--u": "4.2px",
          background:
            "linear-gradient(180deg, #A81B15 0%, #8E1717 40%, #6D1419 72%, #56171F 100%)",
        } as CSSProperties
      }
    >
      {/* BACKGROUND DECORATIONS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* SOFT TRANSLUCENT CIRCLES */}

        <div className="absolute right-[calc(-16*var(--u))] top-[calc(18*var(--u))] h-[calc(44*var(--u))] w-[calc(44*var(--u))] rounded-full border border-white/10 bg-white/[0.04]" />
        <div className="absolute bottom-[calc(26*var(--u))] left-[calc(-10*var(--u))] h-[calc(32*var(--u))] w-[calc(32*var(--u))] rounded-full border border-white/10 bg-white/[0.03]" />
        <div className="absolute bottom-[calc(10*var(--u))] right-[calc(8*var(--u))] h-[calc(18*var(--u))] w-[calc(18*var(--u))] rounded-full border border-white/10" />

        {/* DOTTED CURVED LINE — TOP LEFT */}

        <svg
          viewBox="0 0 100 100"
          className="absolute left-0 top-0 h-[calc(28*var(--u))] w-[calc(32*var(--u))] text-white/15"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="1.6 2.4"
          strokeLinecap="round"
        >
          <path d="M-6 28 C 10 28, 18 18, 20 2" />
          <path d="M-4 40 C 16 40, 28 26, 30 4" />
        </svg>

        {/* DOTTED CURVED LINE — BOTTOM RIGHT */}

        <svg
          viewBox="0 0 100 100"
          className="absolute bottom-0 right-0 h-[calc(28*var(--u))] w-[calc(32*var(--u))] text-white/15"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="1.6 2.4"
          strokeLinecap="round"
        >
          <path d="M106 72 C 90 72, 82 82, 80 98" />
          <path d="M104 60 C 84 60, 72 74, 70 96" />
        </svg>

        {/* FAINT ACADEMIC LINE ART */}

        <svg
          viewBox="0 0 120 90"
          className="absolute bottom-[calc(8*var(--u))] left-[calc(2*var(--u))] h-[calc(24*var(--u))] w-[calc(32*var(--u))] text-white/[0.08]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="10" y="64" width="96" height="12" rx="2" />
          <rect x="20" y="50" width="76" height="12" rx="2" />
          <path d="M42 50 L48 30 L92 30 L98 50" />
          <path d="M52 38 L88 38" />
        </svg>

        {/* FAINT BROAD CURVE */}

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-[calc(34*var(--u))] h-[calc(60*var(--u))] w-full text-white/[0.05]"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.4"
        >
          <path d="M-5 55 C 25 35, 75 35, 105 55" />
        </svg>
      </div>

      {/* TOP BRAND BAR */}

      <div className="absolute left-[calc(7*var(--u))] right-[calc(7*var(--u))] top-[calc(4*var(--u))] z-20 flex items-start justify-between">
        {/* LOGO */}

        <div className="relative h-[calc(6*var(--u))] w-[calc(21*var(--u))]">
          <img
            src="https://res.cloudinary.com/dzlvjxajy/image/upload/v1785517761/s3lpLOGO1_ed0llo.png"
            alt="Studio3Launchpad logo"
            crossOrigin="anonymous"
            className="absolute left-0 top-[-1px] h-full w-full object-contain"
          />
        </div>

        {/* WEBSITE */}

        <span className="pt-[calc(0.4*var(--u))] text-[calc(1.9*var(--u))] font-medium tracking-[0.03em] text-white">
          www.Studio3launchpad.com
        </span>
      </div>

      {/* CARD CONTENT — PADDED FROM HEADER AND FOOTER */}

      <div className="absolute inset-x-0 top-[calc(12*var(--u))] bottom-[calc(15*var(--u))] z-10 flex flex-col items-center px-[calc(5*var(--u))] pt-[calc(1.5*var(--u))] pb-[calc(1.5*var(--u))] text-center">
        {/* MAIN HEADING */}

        <div className="flex flex-col items-center text-white">
          <p className="font-script text-[1.2rem] leading-[1] text-white">
            Congratulations
          </p>

          <h2 className="mt-[calc(0.4*var(--u))] font-outfit text-[2rem] font-black uppercase leading-[1.05] tracking-[0.01em] text-white">
            <span className="block">Campus</span>
            <span className="block">Ambassador</span>
          </h2>
        </div>

        {/* CENTRAL PROFILE CARD + BADGE */}

        <div className="relative mt-[calc(2*var(--u))] h-[calc(42*var(--u))] w-[calc(38*var(--u))] shrink-0">
          <div
            className="h-full w-full overflow-hidden rounded-[calc(3.5*var(--u))] border-[calc(0.35*var(--u))] border-white/25 p-[calc(1.4*var(--u))] shadow-[0_calc(2*var(--u))_calc(6*var(--u))_rgba(0,0,0,0.28)]"
            style={{
              background:
                "linear-gradient(180deg, #B8201A 0%, #A01A16 55%, #851616 100%)",
            }}
          >
            {/* WHITE PORTRAIT FRAME */}

            <div
              data-card-avatar-frame="true"
              className="h-full w-full overflow-hidden rounded-[calc(2.2*var(--u))] bg-[#FBF7F0]"
            >
              {avatar ? (
                <img
                  src={avatar}
                  alt={data.name}
                  data-card-avatar="true"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full w-full place-items-center">
                  <span className="font-display text-[calc(18*var(--u))] leading-none text-[#DA251C]">
                    {data.name
                      ? data.name.trim().charAt(0).toUpperCase()
                      : "A"}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* BADGE — ON BOTTOM EDGE OF PROFILE CARD */}

          {data.badge && (
            <div
              data-card-badge="true"
              className="absolute bottom-0 left-1/2 z-30 w-fit max-w-[calc(78*var(--u))] -translate-x-1/2 translate-y-1/2"
            >
              <div className="flex items-center gap-[calc(0.6*var(--u))] rounded-full border border-[#DA251C]/40 bg-[#FBF7F0] px-[calc(2.4*var(--u))] py-[calc(0.8*var(--u))] text-[calc(1.9*var(--u))] font-bold uppercase tracking-[0.06em] text-[#4B251A] shadow-md">
                <span className="text-[#DA251C]">✦</span>

                <span className="min-w-0 truncate">
                  {data.badge}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* NAME + INSTITUTION */}

        <h3 className="mt-[calc(5*var(--u))] max-w-full break-words font-outfit text-[calc(5.2*var(--u))] font-black uppercase leading-[0.9] tracking-[-0.01em] text-white">
          {data.name || "Your Name"}
        </h3>

        <p className="mt-[calc(0.9*var(--u))] max-w-full break-words text-[calc(2.5*var(--u))] font-semibold uppercase leading-[1.15] tracking-[0.06em] text-white/90">
          {data.institution || "Your Institution Name"}
        </p>

        {/* PERSONAL LINE */}

        <p className="mt-[calc(4*var(--u))] max-w-[calc(84*var(--u))] whitespace-pre-line text-center text-[calc(2.4*var(--u))] font-semibold italic leading-[1.35] text-white/90">
          {data.personalLine ||
            "Building confident, future-ready leaders from every campus. Join the journey-learn, lead, and create your own success."}
        </p>
      </div>

      {/* LOWER DIVIDER */}

      <div className="absolute left-[calc(7*var(--u))] right-[calc(7*var(--u))] top-[calc(111*var(--u))] z-10 border-t border-white/20" />

      {/* FOOTER / SOCIAL ICONS */}

      <div className="absolute bottom-[calc(4*var(--u))] left-[calc(7*var(--u))] right-[calc(7*var(--u))] z-20 pt-[calc(1.6*var(--u))]">
        <div className="flex items-center justify-between text-[calc(1.85*var(--u))] font-semibold text-white">
          <span>Studio3LaunchPad</span>

          <div className="flex items-center gap-[calc(1.2*var(--u))]">
            <span>@Studio3Launchpad</span>

            <div className="flex items-center gap-[calc(0.7*var(--u))]">
              {SOCIAL_ICONS.map(({ label, Icon }) => (
                <span
                  key={label}
                  aria-label={label}
                  className="grid h-[calc(4*var(--u))] w-[calc(4*var(--u))] place-items-center rounded-[calc(1*var(--u))] border border-white/25 bg-white/10"
                >
                  <Icon
                    className="text-white"
                    style={{
                      width: "calc(2*var(--u))",
                      height: "calc(2*var(--u))",
                    }}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

AmbassadorCard.displayName = "AmbassadorCard";
