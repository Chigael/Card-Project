import { GraduationCap } from "lucide-react";

export function StudioHeader() {
  return (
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
          Celebrate your new role as a Campus Ambassador — create a card
          worth sharing!
        </p>
      </div>
    </header>
  );
}
