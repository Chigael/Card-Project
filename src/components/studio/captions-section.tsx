import { Sparkles } from "lucide-react";
import { CaptionCard } from "./caption-card";

type CaptionsSectionProps = {
  captions: Record<string, string>;
};

export function CaptionsSection({ captions }: CaptionsSectionProps) {
  return (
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
        {Object.entries(captions).map(([platform, text]) => (
          <CaptionCard
            key={platform}
            platform={platform}
            text={text}
          />
        ))}
      </div>
    </section>
  );
}
