
import type {
  Dispatch,
  SetStateAction,
} from "react";

import { Upload } from "lucide-react";

import {
  BADGES,
  PERSONAL_LINE_MAX,
} from "./constants";

import { FormBlock } from "./form-block";

import type { Data } from "./types";

const inputClassName =
  "w-full rounded-xl border border-[color:var(--color-ll-border)] bg-white/70 px-4 py-3 text-base outline-none transition focus:border-[color:var(--color-ll-red)] focus:ring-4 focus:ring-[color:var(--color-ll-red)]/10";

type AmbassadorFormProps = {
  data: Data;
  setData: Dispatch<SetStateAction<Data>>;
  avatar?: string;
  avatarError: string | null;
  onAvatarChange: (
    file?: File | null
  ) => void | Promise<void>;
  onRemoveAvatar: () => void;
};

export function AmbassadorForm({
  data,
  setData,
  avatar,
  avatarError,
  onAvatarChange,
  onRemoveAvatar,
}: AmbassadorFormProps) {
  return (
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

        <FormBlock label="Your name" hint="Required">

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
            className={inputClassName}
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
            className={inputClassName}
          />

        </FormBlock>

        {/* PERSONAL LINE */}

        <FormBlock
          label="Your line (optional)"
          hint={`${data.personalLine.length}/${PERSONAL_LINE_MAX}`}
        >

          <textarea
            maxLength={PERSONAL_LINE_MAX}
            rows={3}
            value={data.personalLine}
            onChange={(e) =>
              setData((current) => ({
                ...current,
                personalLine: e.target.value,
              }))
            }
            placeholder="A short message to mark the moment."
            className={`${inputClassName} resize-none`}
          />

        </FormBlock>

        {/* BADGES — SINGLE SELECT */}

        <FormBlock label="Badge" hint="Select one">

          <div className="flex flex-wrap gap-2">

            {BADGES.map((badge) => {
              const active = data.badge === badge;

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

        <FormBlock label="Avatar (optional)">

          <div className="flex flex-wrap items-center gap-4">

            {/* IMAGE PREVIEW */}

            <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[color:var(--color-ll-red-soft)] ring-1 ring-[color:var(--color-ll-border)]">

              {avatar ? (
                <img
                  src={avatar}
                  alt="Uploaded profile photo"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-display text-2xl text-[color:var(--color-ll-red)]">
                  {(data.name.trim()[0] || "?").toUpperCase()}
                </span>
              )}

            </div>

            {/* IMAGE UPLOAD */}

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[color:var(--color-ll-border)] bg-white/70 px-4 py-2 text-sm font-medium transition hover:border-[color:var(--color-ll-red)]/40">

              <Upload className="h-4 w-4" />

              Upload a photo

              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  // Allow selecting the same image again.
                  e.target.value = "";

                  void onAvatarChange(file);
                }}
              />

            </label>

            {/* REMOVE PHOTO */}

            {avatar && (
              <button
                type="button"
                onClick={onRemoveAvatar}
                className="text-sm text-[color:var(--color-ll-muted)] underline underline-offset-2 hover:text-[color:var(--color-ll-red)]"
              >
                Remove
              </button>
            )}

          </div>

          <p className="mt-2 text-xs text-[color:var(--color-ll-muted)]">
            Upload a photo from your phone, tablet or computer. Maximum file size: 10MB.
          </p>

          {avatarError && (
            <p
              role="alert"
              className="mt-2 text-sm text-[color:var(--color-ll-red)]"
            >
              {avatarError}
            </p>
          )}

        </FormBlock>

      </div>

    </section>
  );
}
