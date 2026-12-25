"use client";

import type { RefObject } from "react";
import { useOs } from "./OsContext";
import { PetByteIcon } from "./PixelIcons";

interface PetByteButtonProps {
  variant: "desktop" | "mobile";
  eyesRef?: RefObject<SVGGElement | null>;
}

export function PetByteButton({ variant, eyesRef }: PetByteButtonProps) {
  const { petVisible, pokePet, petJumpKey, petToast } = useOs();

  if (!petVisible) return null;

  if (variant === "mobile") {
    return (
      <button
        type="button"
        onClick={pokePet}
        aria-label="Talk to BYTE mascot"
        className="os-btn os-btn-amber relative px-2 py-1.5 md:hidden"
      >
        <PetByteIcon size={15} darkMode={false} />
        {petToast && (
          <span
            key={petJumpKey}
            aria-hidden="true"
            className="pet-heart-pop pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 font-mono text-xs font-bold text-[#ff4d5a]"
          >
            {petToast.icon}
          </span>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={pokePet}
      title="Click PET BYTE for facts, jokes & time check!"
      aria-label="Click PET BYTE for facts about Abdullah, jokes, and clock greeting"
      className="relative flex w-[74px] flex-col items-center gap-1 border-2 border-[var(--os-amber)] bg-[var(--os-panel)] px-1 py-1.5 font-pixel text-[8.5px] font-bold text-[var(--os-amber)] shadow-[2px_2px_0_var(--os-shadow)] transition-transform active:translate-x-[1px] active:translate-y-[1px]"
    >
      <span
        key={petJumpKey}
        className={petJumpKey > 0 ? "pet-jump inline-flex" : "pet-float inline-flex"}
      >
        <PetByteIcon size={26} eyesRef={eyesRef} darkMode />
      </span>
      <span>PET BYTE</span>
      {petToast && (
        <span
          key={`fx-${petToast.id}`}
          aria-hidden="true"
          className="pet-heart-pop pointer-events-none absolute -top-3 right-1 font-pixel text-xs text-[var(--os-danger)]"
        >
          {petToast.icon}
        </span>
      )}
    </button>
  );
}

export function PetByteToast() {
  const { petToast, petVisible } = useOs();

  if (!petVisible || !petToast) return null;

  return (
    <div
      key={petToast.id}
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-14 left-3 right-3 z-40 border border-[#ffb000] bg-[#070b0f] px-3 py-1.5 font-mono text-[11px] leading-snug text-[#26d98c] shadow-[3px_3px_0_rgba(0,0,0,0.6)] md:left-[104px] md:right-auto md:max-w-md"
    >
      <span className="mr-1.5 font-bold text-[#ffb000]">[BYTE]</span>
      <span>{petToast.message}</span>
    </div>
  );
}
