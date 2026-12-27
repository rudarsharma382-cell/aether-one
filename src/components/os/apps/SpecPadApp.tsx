"use client";

import { ChevronLeft } from "lucide-react";
import { useAetherOS } from "@/store/aetherOSStore";

export function SpecPadApp() {
  const { state, closeApp, setNotes, feedback } = useAetherOS();

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B0C0F] px-4 py-3">
      <div className="flex items-center justify-between border-b hairline-border pb-2.5">
        <button
          type="button"
          onClick={closeApp}
          className="flex items-center gap-1 font-mono-tabular text-[10px] tracking-[0.14em] text-[#C8CCD0] uppercase hover:text-white cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Home
        </button>
        <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#7A7F86] uppercase">
          SPEC PAD
        </span>
      </div>

      <textarea
        aria-label="Engineering scratchpad"
        value={state.notes}
        onChange={(e) => setNotes(e.target.value)}
        className="my-3 flex-1 resize-none border border-white/[0.1] bg-[#141518] p-3 font-mono-tabular text-xs leading-relaxed text-[#F4F6F8] outline-none focus:border-[#C8CCD0]"
        placeholder="Record hardware notes..."
      />

      <div className="flex items-center justify-between font-mono-tabular text-[9px] text-[#7A7F86] uppercase">
        <span>{state.notes.length} CHARS · SAVED LOCAL</span>
        <button
          type="button"
          onClick={() => {
            feedback("tick");
            setNotes("");
          }}
          className="text-[#C8CCD0] hover:text-white cursor-pointer"
        >
          CLEAR
        </button>
      </div>
    </div>
  );
}

