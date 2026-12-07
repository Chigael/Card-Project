
import { createFileRoute } from "@tanstack/react-router";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toPng } from "html-to-image";

import { AmbassadorForm } from "@/components/studio/ambassador-form";
import { prepareAvatar } from "@/components/studio/avatar";
import { CardPreview } from "@/components/studio/card-preview";
import { CaptionsSection } from "@/components/studio/captions-section";
import { StudioFooter } from "@/components/studio/studio-footer";
import { StudioHeader } from "@/components/studio/studio-header";

import {
  DEFAULTS,
  STORAGE_KEY,
} from "@/components/studio/constants";

import type {
  Data,
  ExportState,
} from "@/components/studio/types";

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

function Studio() {
  const [data, setData] = useState<Data>(DEFAULTS);

  const [avatar, setAvatar] = useState<string | undefined>(
    undefined
  );

  const [avatarError, setAvatarError] = useState<string | null>(
    null
  );

  const [exportState, setExportState] =
    useState<ExportState>("idle");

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
      // Ignore malformed storage.
    }
  }, []);

  /* SAVE DATA */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );
    } catch {
      // Ignore storage errors.
    }
  }, [data]);

  /* AVATAR UPLOAD */

  const onAvatarChange = async (file?: File | null) => {
    setAvatarError(null);

    if (!file) return;

    // Validate image type when the browser provides it.
    if (
      file.type &&
      !file.type.startsWith("image/")
    ) {
      setAvatarError(
        "Please select a valid image."
      );
      return;
    }

    // Allow larger photos from mobile devices.
    if (file.size > 10 * 1024 * 1024) {
      setAvatarError(
        "Image is larger than 10MB. Please choose a smaller photo."
      );
      return;
    }

    try {
      const nextAvatar = await prepareAvatar(file);

      // Store the processed image as a Base64 data URL.
      setAvatar(nextAvatar);

    } catch (error) {
      console.error(
        "Avatar processing failed:",
        error
      );

      setAvatarError(
        "We couldn't process this photo. Please try a JPG or PNG image."
      );
    }
  };

  /* DOWNLOAD */

  const canDownload =
    data.name.trim().length > 0 &&
    data.institution.trim().length > 0;

  const handleDownload = useCallback(async () => {
    const card = cardRef.current;

    if (!card || !canDownload) return;

    setExportState("loading");

    let downloadUrl: string | undefined;

    try {
      // Wait for React and browser rendering.
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      });

      // Collect all images inside the card.
      const images = Array.from(
        card.querySelectorAll("img")
      );

      // Wait for every image to finish loading and decoding.
      await Promise.all(
        images.map(async (image) => {
          if (!image.complete) {
            await new Promise<void>((resolve, reject) => {
              const handleLoad = () => {
                cleanup();
                resolve();
              };

              const handleError = () => {
                cleanup();
                reject(
                  new Error("A card image failed to load.")
                );
              };

              const cleanup = () => {
                image.removeEventListener("load", handleLoad);
                image.removeEventListener("error", handleError);
              };

              image.addEventListener("load", handleLoad, {
                once: true,
              });

              image.addEventListener("error", handleError, {
                once: true,
              });
            });
          }

          if (image.naturalWidth === 0) {
            throw new Error(
              "A card image is unavailable."
            );
          }

          if (typeof image.decode === "function") {
            await image.decode();
          }
        })
      );

      // Verify that the uploaded photograph is available.
      const avatarImage =
        card.querySelector<HTMLImageElement>(
          "img[data-card-avatar]"
        );

      if (
        avatarImage &&
        (
          !avatarImage.complete ||
          avatarImage.naturalWidth === 0
        )
      ) {
        throw new Error(
          "Uploaded photograph is unavailable."
        );
      }

      // Generate the PNG.
      const dataUrl = await toPng(card, {
        pixelRatio: 3,
        backgroundColor: "#DA251C",
        cacheBust: false,
        skipFonts: false,

        style: {
          margin: "0",
        },
      });

      // Convert the generated PNG into a Blob.
      const response = await fetch(dataUrl);

      if (!response.ok) {
        throw new Error("Could not generate the PNG file.");
      }

      const pngBlob = await response.blob();

      downloadUrl = URL.createObjectURL(pngBlob);

      // Generate filename.
      const slug =
        data.name
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") ||
        "ambassador";

      // Trigger download.
      const link = document.createElement("a");

      link.href = downloadUrl;

      link.download =
        `Studio3LaunchPad-ambassador-${slug}.png`;

      link.style.display = "none";

      document.body.appendChild(link);

      link.click();

      link.remove();

      // Release the temporary download URL.
      window.setTimeout(() => {
        if (downloadUrl) {
          URL.revokeObjectURL(downloadUrl);
        }
      }, 30000);

      setExportState("done");

      window.setTimeout(() => {
        setExportState("idle");
      }, 2200);

    } catch (error) {
      console.error(
        "Ambassador card export failed:",
        error
      );

      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
      }

      setExportState("error");

      window.setTimeout(() => {
        setExportState("idle");
      }, 2500);
    }
  }, [canDownload, data.name]);

  /* SOCIAL CAPTIONS */

  const institutionTag = data.institution.replace(
    /[^A-Za-z0-9]/g,
    ""
  );

  const captions = useMemo(
    () => ({
      LinkedIn: `I'm officially a Studio3Launchpad Student Ambassador! 🚀

I'm excited to be joining Studio3 Launchpad as a Student Ambassador!

For me, this is an opportunity to connect with ambitious students, explore new ideas, develop practical skills and be part of a community that encourages learning and growth.

What excites me most is the chance to learn by doing, meet people with different experiences and help more students discover opportunities to build their confidence and develop their careers.

I'm looking forward to sharing what I learn, connecting with other ambassadors and making the most of this experience.

Excited to see where this journey takes me!

If you're part of Studio3Launchpad too, I'd love to connect. What are you currently working on?

#Studio3Launchpad #StudentAmbassador #CareerDevelopment #StudentCommunity #LearningByDoing`,

      "X / Twitter": `I'm officially a Studio3Launchpad Student Ambassador! 🚀

Excited to connect with ambitious students, learn by doing and help more people discover opportunities to grow.

If you're part of Studio3Launchpad too, let's connect — what are you currently working on?

#Studio3Launchpad #StudentAmbassador #LearningByDoing`,

      Instagram: `I'm officially a Studio3Launchpad Student Ambassador! 🚀✨

I'm excited to be joining Studio3 Launchpad as a Student Ambassador representing ${data.institution}!

This is my chance to connect with ambitious students, explore new ideas, develop practical skills and grow within a community that encourages learning.

What excites me most? Learning by doing, meeting people with different experiences, and helping more students discover opportunities to build their confidence and careers.

Excited to see where this journey takes me — if you're part of Studio3Launchpad too, I'd love to connect. What are you currently working on?

#Studio3Launchpad #StudentAmbassador #CareerDevelopment #StudentCommunity #LearningByDoing #${institutionTag}`,

      TikTok: `POV: You just became a Studio3Launchpad Student Ambassador 🚀

Excited to learn by doing, connect with ambitious students and help more people discover opportunities to grow.

If you're part of Studio3Launchpad too, let's connect — what are you currently working on?

#Studio3Launchpad #StudentAmbassador #LearningByDoing #${institutionTag}`,
    }),
    [data.institution, institutionTag]
  );

  /* PAGE */

  return (
    <div className="min-h-screen bg-[color:var(--color-ll-cream)] font-sans text-[color:var(--color-ll-brown)] antialiased">

      <StudioHeader />

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start">

          <AmbassadorForm
            data={data}
            setData={setData}
            avatar={avatar}
            avatarError={avatarError}
            onAvatarChange={onAvatarChange}
            onRemoveAvatar={() => setAvatar(undefined)}
          />

          <CardPreview
            data={data}
            avatar={avatar}
            cardRef={cardRef}
            canDownload={canDownload}
            exportState={exportState}
            onDownload={handleDownload}
          />

        </div>

        <CaptionsSection captions={captions} />

      </main>

      <StudioFooter />

    </div>
  );
}
