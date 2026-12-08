import { CardRow } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function SkeletonRow() {
  return (
    <CardRow>
      <div className="flex items-center gap-3">
        <span className="skeleton w-[32px] h-[32px] rounded-lg" />
        <span className="skeleton w-[96px] h-[13px]" />
      </div>
      <span className="skeleton w-[64px] h-[13px]" />
    </CardRow>
  );
}

export function RowIcon({ children, bg = "bg-[#F3F4F6]" }: { children: React.ReactNode; bg?: string }) {
  return (
    <span className={cn(
      "w-[32px] h-[32px] rounded-lg flex items-center justify-center flex-shrink-0",
      "border-[1.5px] border-[#09090B] shadow-[1.5px_1.5px_0_#09090B]",
      bg
    )}>
      {children}
    </span>
  );
}

export function SectionLabel({ children, color = "#7C3AED" }: { children: string; color?: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <div className="w-[3px] h-[18px] rounded-full flex-shrink-0" style={{ background: color }} />
      <p className="font-sans font-black text-[1rem] tracking-[-0.025em] text-[#09090B]">
        {children}
      </p>
    </div>
  );
}

/** Four-colour stripe at the top of every screen. */
export function AccentStripe({ height = 5 }: { height?: number }) {
  return (
    <div className="flex" style={{ height }}>
      <div className="flex-1 bg-[#7C3AED]" />
      <div className="flex-1 bg-[#FFE500]" />
      <div className="flex-1 bg-[#22C55E]" />
      <div className="flex-1 bg-[#3B82F6]" />
    </div>
  );
}
