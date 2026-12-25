"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="bevel-in flex min-h-[340px] flex-col items-center justify-center gap-4 bg-[#070b0f] p-6 text-center font-mono text-[#e6edf3]">
      <span className="border border-[#ff4d5a] px-2.5 py-1 text-[11px] font-bold text-[#ff4d5a]">
        ERROR 0x00000404 :: SECTOR_NOT_FOUND
      </span>

      <h1 className="font-pixel text-3xl text-[#ffb000] sm:text-4xl">
        GAME OVER (404)
      </h1>

      <p className="max-w-md text-xs leading-relaxed text-[#8b9bb0] sm:text-sm">
        The route you requested drifted into an unmapped sector. Press reboot to
        return to HOME.EXE or jump back to your previous location.
      </p>

      <div className="mt-1 flex flex-wrap justify-center gap-2.5">
        <Link href="/" className="os-btn os-btn-primary">
          ▶ REBOOT HOME
        </Link>
        <button
          type="button"
          onClick={() => router.back()}
          className="os-btn os-btn-amber"
        >
          ◄ GO BACK
        </button>
      </div>
    </div>
  );
}
