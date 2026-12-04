import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CaptionCard({
  platform,
  text,
}: {
  platform: string;
  text: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);

      setCopied(true);

      setTimeout(() => setCopied(false), 1600);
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
