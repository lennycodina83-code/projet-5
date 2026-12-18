import { cn } from "@/lib/utils";

/** Reprend le nuage de la maquette avec le sigle MDD. */
export function MddLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="MDD"
      className={cn("mdd-logo relative inline-block aspect-[2.24] w-20 shrink-0 text-primary", className)}
    >
      <span className="absolute inset-x-0 bottom-0 h-[44%] rounded-l-full rounded-tr-full bg-current" />
      <span className="absolute bottom-0 left-0 aspect-square w-[45%] rounded-full bg-current" />
      <span className="absolute bottom-0 left-[32%] aspect-square w-[39%] rounded-full bg-current" />
      <span className="absolute bottom-0 left-[63%] aspect-square w-[28%] rounded-full bg-current" />
      <span aria-hidden="true" className="mdd-logo-text absolute bottom-0 left-[24%] font-semibold leading-none text-white">
        MDD
      </span>
    </span>
  );
}
