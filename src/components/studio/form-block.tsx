import type { ReactNode } from "react";

export function FormBlock({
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
