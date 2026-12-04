import type { RefObject } from "react";
import { Check, Download } from "lucide-react";
import { AmbassadorCard } from "./ambassador-card";
import type { Data, ExportState } from "./types";

type CardPreviewProps = {
  data: Data;
  avatar?: string;
  cardRef: RefObject<HTMLDivElement | null>;
  canDownload: boolean;
  exportState: ExportState;
  onDownload: () => void;
};

export function CardPreview({
  data,
  avatar,
  cardRef,
  canDownload,
  exportState,
  onDownload,
}: CardPreviewProps) {
  return (
    <section className="self-start lg:sticky lg:top-8">
      <div
        className="mx-auto w-full"
        style={{ maxWidth: "min(100%, 420px)" }}
      >
        <AmbassadorCard ref={cardRef} data={data} avatar={avatar} />

        <button
          type="button"
          disabled={!canDownload || exportState === "loading"}
          onClick={onDownload}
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
  );
}
