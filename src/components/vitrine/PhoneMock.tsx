import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Cadre de téléphone sobre : aplat sombre, aucun halo. */
export function PhoneMock({
  children,
  label,
  className,
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative mx-auto w-[15.5rem] rounded-[2.25rem] bg-[#16211d] p-2 sm:w-[17rem]",
        className,
      )}
    >
      <div className="aspect-[9/18.5] overflow-hidden rounded-[1.75rem] bg-white text-slate-900">
        {children}
      </div>
    </div>
  );
}
