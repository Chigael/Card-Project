
import { createFileRoute } from "@tanstack/react-router";
import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { CSSProperties, ReactNode, Ref } from "react";
import { toPng } from "html-to-image";
import {
  Upload,
  Download,
  Copy,
  Check,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import {
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const Route = createFileRoute("/")({
  component: Studio,
  head: () => ({
    meta: [
      {
        title: "GetCard Studio",
      },
      {
        name: "description",
        content:
          "Design your personalized card and celebrate your achievement.",
      },
      {
        property: "og:title",
        content: "GetCard Studio",
      },
      {
        property: "og:description",
        content:
          "Create a premium, shareable card in seconds.",
      },
    ],
  }),
});

const BADGES = [
  "#Studio3LaunchPadCampusAmbassador",
  "#Studio3LaunchPadAmbassador",
  "#AmbassadorClassOf2026",
   "#Studio3LaunchPadYouthAmbassadorClassOf2026",
];

const SOCIAL_ICONS = [
  { label: "X", Icon: FaXTwitter },
  { label: "LinkedIn", Icon: FaLinkedinIn },
  { label: "Instagram", Icon: FaInstagram },
  { label: "TikTok", Icon: FaTiktok },
  { label: "YouTube", Icon: FaYoutube },
];

const STORAGE_KEY = "Studio3LaunchPad-graduation-v1";

type Data = {
  name: string;
  institution: string;
  personalLine: string;
  badge: string;
};

const DEFAULTS: Data = {
  name: "Dele Chukwu",
  institution: "University of Lagos",
  personalLine: "Our goal is to build confident, future-ready leaders from every campus.Join the journey—learn, lead, and create your own success..",
  badge: "#Studio3LaunchPadAmbassador",
};

function Studio() {
  const [data, setData] = useState<Data>(DEFAULTS);

  const [avatar, setAvatar] = useState<string | undefined>();

  const [avatarError, setAvatarError] =
    useState<string | null>(null);

  const [exportState, setExportState] =
    useState<"idle" | "loading" | "done" | "error">("idle");

  const cardRef = useRef<HTMLDivElement>(null);

  /* RESTORE SAVED DATA */

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (!raw) return;

      const parsed = JSON.parse(raw) as Partial<Data> & {
        track?: string;
        badges?: string[];
      };

      setData((current) => ({
        ...current,
        ...parsed,
        institution:
          parsed.institution ||
          parsed.track ||
          current.institution,
        badge:
          parsed.badge ||
          parsed.badges?.[0] ||
          current.badge,
      }));
    } catch {

    }
  }, []);

  /* SAVE DATA */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data),
      );
    } catch {
      /* Ignore storage errors */
    }
  }, [data]);

  /* AVATAR UPLOAD*/

  const onAvatarChange = (file?: File | null) => {
    setAvatarError(null);

    if (!file) return;

    if (
      !/^image\/(jpeg|jpg|png|webp)$/i.test(
        file.type,
      )
    ) {
      setAvatarError(
        "Please upload a JPG, PNG, or WEBP file.",
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setAvatarError(
        "File is over 5MB. Try a smaller photo.",
      );
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setAvatar(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  /* DOWNLOAD */

  const canDownload =
    data.name.trim().length > 0 &&
    data.institution.trim().length > 0;

  const handleDownload = useCallback(async () => {
    const card = cardRef.current;

    if (!card || !canDownload) return;

    setExportState("loading");

    try {
    
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      });

      const dataUrl = await toPng(card, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: "#DA251C",
        skipFonts: false,
        style: {
          margin: "0",
        },
      });

      const slug =
        data.name
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") ||
        "ambassador";

      const link =
        document.createElement("a");

      link.download =
        `Studio3LaunchPad-ambassador-${slug}.png`;

      link.href = dataUrl;
      link.style.display = "none";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setExportState("done");

      window.setTimeout(() => {
        setExportState("idle");
      }, 2200);
    } catch (error) {
      console.error(
        "Ambassador card export failed:",
        error,
      );

      setExportState("error");

      window.setTimeout(() => {
        setExportState("idle");
      }, 2500);
    }
  }, [canDownload, data.name]);

  /* SOCIAL CAPTIONS */

  const institutionTag = data.institution.replace(
    /[^A-Za-z0-9]/g,
    "",
  );

  const captions = useMemo(
    () => ({
      LinkedIn: `I'm officially a Studio3LaunchPad Campus Ambassador! 🎓

This journey has been filled with learning, building, challenges, growth, and moments that pushed me beyond what I thought I could do.

I'm proud to represent ${data.institution} as a Campus Ambassador and even more excited about what comes next.

To everyone who taught, supported, challenged, and built alongside me — thank you.

This is not the end. It's another beginning.

Here's to building what's next. 🚀

#Studio3LaunchPad #CampusAmbassador #${institutionTag}`,

      "X / Twitter": `Officially a Studio3LaunchPad Campus Ambassador 🎓

Representing ${data.institution}.

Learned. Built. Collaborated. Grew.

Now it's time for the next chapter. 🚀

#Studio3LaunchPad #CampusAmbassador`,

      Instagram: `WE DID IT. 🎓✨

Officially a Studio3LaunchPad Campus Ambassador!

I'm representing ${data.institution}, and I'm leaving with more than just new skills — I'm leaving with projects, lessons, connections, confidence, and a bigger vision for what I can build.

Here's to everything we learned and everything we're about to create. ❤️

#Studio3LaunchPad #CampusAmbassador #TechCommunity #${institutionTag}`,

      TikTok: `POV: You just became a Studio3LaunchPad Campus Ambassador 🎓

${data.institution} — let's go.

On to building what's next. 🚀

#Studio3LaunchPad #CampusAmbassador #${institutionTag}`,
    }),
    [data.institution, institutionTag],
  );

  return (
    <div className="min-h-screen bg-[color:var(--color-ll-cream)] font-sans text-[color:var(--color-ll-brown)] antialiased">
      {/* HEADER */}

      <header className="border-b border-[color:var(--color-ll-border)]/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-8">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[color:var(--color-ll-red)] text-white">
              <GraduationCap className="h-5 w-5" />
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-ll-muted)]">
                GetCard Studio
              </p>

              <h1
                className="font-display text-3xl uppercase leading-none tracking-wide sm:text-4xl"
                style={{ letterSpacing: "0.02em" }}
              >
               GetCard
              </h1>
            </div>
          </div>

          <p className="max-w-md text-sm text-[color:var(--color-ll-muted)] sm:text-right">
            Celebrate your new role as a Campus
            Ambassador — create a card worth
            sharing!
          </p>
        </div>
      </header>

      {/* MAIN */}

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start">
          {/* FORM */}

          <section className="rounded-3xl border border-[color:var(--color-ll-border)] bg-white/60 p-6 shadow-sm backdrop-blur sm:p-8">
            <div className="mb-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-ll-muted)]">
                Personalize your card
              </p>

              <h2 className="mt-1 font-display text-3xl uppercase">
                Your ambassador details
              </h2>
            </div>

            <div className="space-y-7">
              {/* NAME */}

              <FormBlock
                label="Your name"
                hint="Required"
              >
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) =>
                    setData((current) => ({
                      ...current,
                      name: e.target.value,
                    }))
                  }
                  placeholder="Dele Chukwu"
                  className="w-full rounded-xl border border-[color:var(--color-ll-border)] bg-white/70 px-4 py-3 text-base outline-none transition focus:border-[color:var(--color-ll-red)] focus:ring-4 focus:ring-[color:var(--color-ll-red)]/10"
                />
              </FormBlock>

              {/* INSTITUTION */}

              <FormBlock
                label="Institution / Organisation"
                hint="Required"
              >
                <input
                  type="text"
                  value={data.institution}
                  onChange={(e) =>
                    setData((current) => ({
                      ...current,
                      institution: e.target.value,
                    }))
                  }
                  placeholder="University of Lagos"
                  className="w-full rounded-xl border border-[color:var(--color-ll-border)] bg-white/70 px-4 py-3 text-base outline-none transition focus:border-[color:var(--color-ll-red)] focus:ring-4 focus:ring-[color:var(--color-ll-red)]/10"
                />
              </FormBlock>

              {/* PERSONAL LINE */}

              <FormBlock
                label="Your line (optional)"
                hint={`${data.personalLine.length}/120`}
              >
                <textarea
                  maxLength={120}
                  rows={2}
                  value={data.personalLine}
                  onChange={(e) =>
                    setData((current) => ({
                      ...current,
                      personalLine: e.target.value,
                    }))
                  }
                  placeholder="A short message to mark the moment."
                  className="w-full resize-none rounded-xl border border-[color:var(--color-ll-border)] bg-white/70 px-4 py-3 text-base outline-none transition focus:border-[color:var(--color-ll-red)] focus:ring-4 focus:ring-[color:var(--color-ll-red)]/10"
                />
              </FormBlock>

              {/* BADGES — SINGLE SELECT */}

              <FormBlock
                label="Badge"
                hint="Select one"
              >
                <div className="flex flex-wrap gap-2">
                  {BADGES.map((badge) => {
                    const active =
                      data.badge === badge;

                    return (
                      <button
                        key={badge}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setData((current) => ({
                            ...current,
                            badge,
                          }))
                        }
                        className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-150 ${
                          active
                            ? "border-[color:var(--color-ll-red)] bg-[color:var(--color-ll-red)] text-white shadow-sm"
                            : "border-[color:var(--color-ll-border)] bg-white/60 text-[color:var(--color-ll-brown)] hover:border-[color:var(--color-ll-red)]/40"
                        }`}
                      >
                        {badge}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-2 text-xs text-[color:var(--color-ll-muted)]">
                  Choose one badge to appear on your ambassador card.
                </p>
              </FormBlock>

              {/* AVATAR */}

              <FormBlock
                label="Avatar (optional)"
              >
                <div className="flex items-center gap-4">
                  <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[color:var(--color-ll-red-soft)] ring-1 ring-[color:var(--color-ll-border)]">
                    {avatar ? (
                      <img
                        src={avatar}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-display text-2xl text-[color:var(--color-ll-red)]">
                        {(
                          data.name.trim()[0] ||
                          "?"
                        ).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[color:var(--color-ll-border)] bg-white/70 px-4 py-2 text-sm font-medium transition hover:border-[color:var(--color-ll-red)]/40">
                    <Upload className="h-4 w-4" />

                    Upload a photo

                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={(e) =>
                        onAvatarChange(
                          e.target.files?.[0],
                        )
                      }
                    />
                  </label>

                  {avatar && (
                    <button
                      type="button"
                      onClick={() =>
                        setAvatar(undefined)
                      }
                      className="text-sm text-[color:var(--color-ll-muted)] underline underline-offset-2 hover:text-[color:var(--color-ll-red)]"
                    >
                      Remove
                    </button>
                  )}
                </div>

                {avatarError && (
                  <p className="mt-2 text-sm text-[color:var(--color-ll-red)]">
                    {avatarError}
                  </p>
                )}
              </FormBlock>
            </div>
          </section>

          {/* CARD PREVIEW */}

          <section className="self-start lg:sticky lg:top-8">
            <div
              className="mx-auto w-full"
              style={{
                maxWidth: "min(100%, 420px)",
              }}
            >
              <GraduationCard
                ref={cardRef}
                data={data}
                avatar={avatar}
              />

              <button
                type="button"
                disabled={
                  !canDownload ||
                  exportState === "loading"
                }
                onClick={handleDownload}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white transition ${
                  canDownload
                    ? "bg-[color:var(--color-ll-red)] shadow-lg shadow-[color:var(--color-ll-red)]/20 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
                    : "cursor-not-allowed bg-[color:var(--color-ll-muted)]/50"
                }`}
              >
                {exportState === "loading" ? (
                  "Generating your card…"
                ) : exportState === "done" ? (
                  <>
                    <Check className="h-4 w-4" />
                    Card downloaded
                  </>
                ) : exportState === "error" ? (
                  "Something went wrong — try again"
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Download your ambassador card
                  </>
                )}
              </button>

              <p className="mt-2 text-center text-xs text-[color:var(--color-ll-muted)]">
                Exports as a high-resolution PNG.
              </p>
            </div>
          </section>
        </div>

        {/*  CAPTIONS*/}

        <section className="mt-16 sm:mt-20">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-ll-muted)]">
                Share the moment
              </p>

              <h2 className="font-display text-2xl uppercase sm:text-3xl">
                Ready-to-post captions
              </h2>
            </div>

            <Sparkles className="h-5 w-5 text-[color:var(--color-ll-red)]" />
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {(
              Object.keys(captions) as (
                keyof typeof captions
              )[]
            ).map((platform) => (
              <CaptionCard
                key={platform}
                platform={platform}
                text={captions[platform]}
              />
            ))}
          </div>
        </section>
      </main>

      {/*FOOTER */}

      <footer className="mt-16 border-t border-[color:var(--color-ll-border)]/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-8 text-xs uppercase tracking-[0.22em] text-[color:var(--color-ll-muted)] sm:flex-row sm:px-8">
          <span>
            Studio3LaunchPad · Campus Ambassador · Celebrate the Journey
          </span>

          <span>
            © {new Date().getFullYear()} Studio3LaunchPad
          </span>
        </div>
      </footer>
    </div>
  );
}

/*FORM BLOCk */

function FormBlock({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-ll-muted)]">
          {label}
        </label>

        {hint && (
          <span className="text-[11px] tracking-wider text-[color:var(--color-ll-muted)]">
            {hint}
          </span>
        )}
      </div>

      {children}
    </div>
  );
}

/*GRADUATION CARD*/

const GraduationCard = forwardRef<
  HTMLDivElement,
  {
    data: Data;
    avatar?: string;
  }
>(function GraduationCard(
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
      node.style.setProperty(
        "--u",
        `${node.clientWidth / 100}px`,
      );
    };

    updateUnit();

    const observer = new ResizeObserver(updateUnit);

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={setRefs}
      id="graduation-card"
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

      <div className="absolute left-[calc(7*var(--u))] right-[calc(7*var(--u))] top-[calc(3.5*var(--u))] z-20 flex items-start justify-between">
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

      <div className="absolute inset-x-0 top-[calc(12*var(--u))] bottom-[calc(15*var(--u))] z-10 flex flex-col items-center px-[calc(5*var(--u))] pb-[calc(1.5*var(--u))] pt-[calc(1.5*var(--u))] text-center">

        {/* MAIN HEADING */}

        <div className="flex flex-col items-center text-white">
          <p className="font-script text-[1rem] leading-[1] text-white">
            Congratulations
          </p>

          <h2 className="mt-[calc(0.4*var(--u))] font-lato text-[2rem] font-black uppercase leading-[1.05] tracking-[0.01em] text-white">
            <span className="block">Campus</span>
            <span className="block">Ambassador</span>
          </h2>
        </div>

        {/* CENTRAL PROFILE CARD + BADGE */}

        <div className="relative mt-[calc(2*var(--u))] h-[calc(44*var(--u))] w-[calc(38*var(--u))] shrink-0">
          <div
            className="h-full w-full overflow-hidden rounded-[calc(3.5*var(--u))] border-[calc(0.35*var(--u))] border-white/25 p-[calc(1.4*var(--u))] shadow-[0_calc(2*var(--u))_calc(6*var(--u))_rgba(0,0,0,0.28)]"
            style={{
              background:
                "linear-gradient(180deg, #B8201A 0%, #A01A16 55%, #851616 100%)",
            }}
          >
            {/* WHITE PORTRAIT FRAME */}

            <div className="h-full w-full overflow-hidden rounded-[calc(2.2*var(--u))] bg-[#FBF7F0]">
              {avatar ? (
                <img
                  src={avatar}
                  alt={data.name}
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
            <div className="absolute bottom-0 left-1/2 z-30 w-fit max-w-[calc(78*var(--u))] -translate-x-1/2 translate-y-1/2">
              <div className="flex items-center gap-[calc(0.6*var(--u))] rounded-full border border-[#DA251C]/40 bg-[#FBF7F0] px-[calc(2.4*var(--u))] py-[calc(0.8*var(--u))] text-[calc(1.9*var(--u))] font-bold uppercase tracking-[0.06em] text-[#4B251A] shadow-md">
                <span className="text-[#DA251C]">
                  ✦
                </span>

                <span className="min-w-0 truncate">
                  {data.badge}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* NAME + INSTITUTION */}

        <h3 className="mt-[calc(5*var(--u))] max-w-full break-words font-display text-[calc(5.2*var(--u))] font-black uppercase leading-[0.9] tracking-[-0.01em] text-white">
          {data.name || "Your Name"}
        </h3>

        <p className="mt-[calc(0.9*var(--u))] max-w-full break-words text-[calc(2.5*var(--u))] font-semibold uppercase leading-[1.15] tracking-[0.06em] text-white/90">
          {data.institution ||
            "Your Institution Name"}
        </p>

        {/* PERSONAL LINE */}

        <p className="mt-[calc(4*var(--u))] max-w-[calc(84*var(--u))] text-center text-[calc(2.4*var(--u))] font-semibold italic leading-[1.35] text-white/90">
          {data.personalLine ||
            "“You learned. You built. You made it.”"}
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

GraduationCard.displayName = "GraduationCard";

/*CAPTION CARD */

function CaptionCard({
  platform,
  text,
}: {
  platform: string;
  text: string;
}) {
  const [copied, setCopied] =
    useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);

      setCopied(true);

      setTimeout(
        () => setCopied(false),
        1600,
      );
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col rounded-2xl border border-[color:var(--color-ll-border)] bg-white/70 p-5 backdrop-blur">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-ll-brown)]">
          {platform}
        </span>

        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--color-ll-border)] bg-[color:var(--color-ll-cream)] px-3 py-1 text-xs font-semibold text-[color:var(--color-ll-brown)] transition hover:border-[color:var(--color-ll-red)]/40 hover:text-[color:var(--color-ll-red)]"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}

          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[color:var(--color-ll-brown)]/90">
        {text}
      </p>
    </div>
  );
}