import type { ReactNode } from "react";

export function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden">
      <div className="flex w-max animate-marquee gap-16 py-6">
        {children}
        {children}
      </div>
    </div>
  );
}
