
import { createFileRoute } from "@tanstack/react-router";
import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode, Ref } from "react";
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
  FaTwitter,
} from "react-icons/fa";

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

const TRACKS = [
  "Frontend Engineering",
  "Backend Engineering",
  "Product Management",
  "UI/UX Design",
  "Data Analytics",
  "Cybersecurity",
] as const;

const BADGES = [
  "#Studio3LaunchPadGraduate",
  "#Studio3LaunchPad",
  "#ClassOf2026",
  "#Studio3LaunchPadCohort2"
];

const STORAGE_KEY = "Studio3LaunchPad-graduation-v1";

type Data = {
  name: string;
  track: string;
  personalLine: string;
  badge: string;
};

const DEFAULTS: Data = {
  name: "Dele Chukwu",
  track: "Frontend Engineering",
  personalLine: "Built with purpose. Shipping what's next.",
  badge: "#Studio3LaunchPadGraduate",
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

      const parsed = JSON.parse(raw) as Partial<Data>;

      setData((current) => ({
        ...current,
        ...parsed,

        badge:
          parsed.badge ||
          (
            parsed as Partial<Data> & {
              badges?: string[];
            }
          ).badges?.[0] ||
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
    data.name.trim().length > 0;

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
        "graduate";

      const link =
        document.createElement("a");

      link.download =
        `Studio3LaunchPad-graduation-${slug}.png`;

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
        "Graduation card export failed:",
        error,
      );

      setExportState("error");

      window.setTimeout(() => {
        setExportState("idle");
      }, 2500);
    }
  }, [canDownload, data.name]);

  /* SOCIAL CAPTIONS */

  const trackTag = data.track.replace(
    /[^A-Za-z0-9]/g,
    "",
  );

  const captions = useMemo(
    () => ({
      LinkedIn: `I'm officially a Studio3LaunchPad graduate! 🎓

This journey has been filled with learning, building, challenges, growth, and moments that pushed me beyond what I thought I could do.

I'm proud to have completed the Studio3LaunchPad program in ${data.track} and even more excited about what comes next.

To everyone who taught, supported, challenged, and built alongside me — thank you.

This is not the end. It's another beginning.

Here's to building what's next. 🚀

#Studio3LaunchPad #Studio3LaunchPadGraduate #${trackTag}`,

      "X / Twitter": `Officially a Studio3LaunchPad graduate 🎓

Completed my journey in ${data.track}.

Learned. Built. Collaborated. Grew.

Now it's time for the next chapter. 🚀

#Studio3LaunchPad #Studio3LaunchPadGraduate`,

      Instagram: `WE DID IT. 🎓✨

Officially a Studio3LaunchPad graduate!

I completed my journey in ${data.track}, and I'm leaving with more than just new skills — I'm leaving with projects, lessons, connections, confidence, and a bigger vision for what I can build.

Here's to everything we learned and everything we're about to create. ❤️

#Studio3LaunchPad #Studio3LaunchPadGraduate #TechGraduation #${trackTag}`,

      TikTok: `POV: You just graduated from Studio3LaunchPad 🎓

${data.track} — done.

On to building what's next. 🚀

#Studio3LaunchPad #Studio3LaunchPadGraduate #${trackTag}`,
    }),
    [data.track, trackTag],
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
            You made it. Celebrate the journey,
            and everything you acheived!.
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
                Your graduation details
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

              {/* TRACK */}

              <FormBlock label="Track">
                <div className="flex flex-wrap gap-2">
                  {TRACKS.map((track) => {
                    const active =
                      data.track === track;

                    return (
                      <button
                        key={track}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setData((current) => ({
                            ...current,
                            track,
                          }))
                        }
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition duration-150 ${
                          active
                            ? "border-[color:var(--color-ll-red)] bg-[color:var(--color-ll-red)] text-white shadow-sm"
                            : "border-[color:var(--color-ll-border)] bg-white/60 text-[color:var(--color-ll-brown)] hover:border-[color:var(--color-ll-red)]/40"
                        }`}
                      >
                        {track}
                      </button>
                    );
                  })}
                </div>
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
                  Choose one badge to appear on your graduation card.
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
                    Download your graduation card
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
            Studio3LaunchPad · Graduation · Celebrate the Journey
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
  return (
    <div
      ref={ref}
      id="graduation-card"
      className="
        relative
        mx-auto
        aspect-[4/5]
        w-full
        max-w-[480px]
        overflow-hidden
        rounded-[34px]
        bg-[#DA251C]
        shadow-[0_25px_70px_rgba(75,37,26,0.20)]
      "
    >
      {/*BACKGROUND IMAGE*/}

      <img
        src="https://res.cloudinary.com/dzlvjxajy/image/upload/v1785493750/cardbg_e7hjcf.png"
        alt=""
        aria-hidden="true"
        crossOrigin="anonymous"
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
        "
      />

      {/* RED BRAND OVERLAY */}

      <div
        className="
          absolute
          inset-0
          bg-[#DA251C]/10
          mix-blend-color
        "
      />

      {/* DARK READABILITY OVERLAY */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-black/25
          via-transparent
          to-black/30
        "
      />

      {/* TOP BRAND BAR*/}

      <div className="
    absolute
    left-[7%]
    right-[7%]
    top-[20px]
    z-20
    flex
    items-start
    justify-between
  "
>
  {/* LOGO */}
  <div
    className="
      relative
      h-[24px]
      w-[90px]
    "
  >
    <img
      src="https://res.cloudinary.com/dzlvjxajy/image/upload/v1785502577/s3LOGO4_xmrm8x.png"
      alt="Studio3Launchpad logo"
      crossOrigin="anonymous"
      className="
        absolute
        left-0
        top-[-4px]
        h-auto
        w-[90px]
        object-contain
      "
    />
  </div>

  {/* WEBSITE */}
  <span
    className="
      pt-[4px]
      text-[8px]
      font-medium
      tracking-[0.03em]
      text-white
    "
  >
    www.Studio3launchpad.com
  </span>
</div>

      {/* MAIN CONTENT*/}

      <div
        className="
          absolute
          inset-x-0
          top-[70px]
          bottom-[60px]
          z-10
          flex
          flex-col
          items-center
          justify-start
          overflow-hidden
          px-[8%]
          pt-5
          text-center
          text-white
        "
      >
        {/* TITLE */}

        <h2
          className="
            font-card-display
            text-[clamp(32px,9vw,34px)]
            font-black
            uppercase
            leading-[0.78]
            tracking-[-0.04em]
          "
        >
          Studio3LaunchPad
          <br />
          Cohort2
        </h2>

        {/* SUBTITLE */}

        <p
          className="
            mt-1
            max-w-[280px]
            text-[8px]
            font-medium
            italic
            leading-4
            tracking-wide
            text-white/90
          "
        >
          Celebrating the journey and growth of our community.
        </p>

        {/* AVATAR */}

        <div
          className="
            mt-6
            flex
            h-[105px]
            w-[105px]
            shrink-0
            items-center
            justify-center
            overflow-hidden
            border-[3px]
            border-white
            bg-black/10
            ring-4
            ring-white/30
          "
        >
          {avatar ? (
            <img
              src={avatar}
              alt={data.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <span
              className="
                font-card-display
                text-5xl
                font-bold
                text-white
              "
            >
              {data.name
                ? data.name
                    .trim()
                    .charAt(0)
                    .toUpperCase()
                : "G"}
            </span>
          )}
        </div>

        {/* SELECTED BADGE */}

        {data.badge && (
          <div className="mt-[-1px]">
            <div
              className="
                flex
                items-center
                gap-1
                rounded-full
                bg-white
                px-3
                py-1.5
                text-[7px]
                font-bold
                uppercase
                tracking-[0.1em]
                text-[#4B251A]
                shadow-md
              "
            >
              <span className="text-[#DA251C]">
                ✦
              </span>

              <span>{data.badge}</span>
            </div>
          </div>
        )}

        {/* GRADUATION STATUS */}

        <div className="mt-2">
          <p
            className="
              text-[8px]
              font-medium
              uppercase
              tracking-[0.28em]
              text-white/90
            "
          >
            Officially Graduated
          </p>

          {/* NAME */}

          <h3
            className="
              mt-2
              max-w-[380px]
              break-words
              font-card-display
              text-[clamp(28px,8vw,32px)]
              font-black
              uppercase
              leading-[0.82]
              tracking-[-0.035em]
            "
          >
            {data.name || "YOUR NAME"}
          </h3>

          {/* TRACK */}

          <div
            className="
              mx-auto
              mt-2
              w-fit
              max-w-[90%]
              rounded-full
              bg-[#DA251C]
              px-5
              py-1.5
              text-[9px]
              font-bold
              text-white
              shadow-md
            "
          >
            {data.track}
          </div>

          {/* PERSONAL LINE */}

          <p
            className="
              mx-auto
              mt-4
              max-w-[300px]
              text-[8px]
              font-semibold
              italic
              leading-4
              text-white/95
            "
          >
            {data.personalLine ||
              "“You learned. You built. You made it.”"}
          </p>
        </div>
      </div>

      {/* FOOTER / SOCIAL ICONS */}

      <div
        className="
          absolute
          bottom-[5%]
          left-[7%]
          right-[7%]
          z-20
          border-t
          border-white/40
          pt-3
        "
      >
          <div
            className="
        flex
        items-center
        justify-between
        text-[8px]
        font-semibold
        text-white
      "
          >
            <span>GetCard</span>

            <div className="flex items-center gap-2">
              <span>@GetCard</span>
              <div className="flex items-center gap-1.5">
                <span>𝕏</span>
                <FaLinkedinIn className="h-2 w-2" />
                <FaInstagram className="h-2 w-2" />
                <FaTiktok className="h-2 w-2" />
                <FaYoutube className="h-2 w-2" />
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