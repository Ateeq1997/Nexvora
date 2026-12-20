import { cn } from "@/lib/utils";

/** Four little equaliser bars; they dance while sound is on. */
function SoundBars({ on, className }: { on: boolean; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("sound-bars", on && "is-on", className)}>
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export { SoundBars };
