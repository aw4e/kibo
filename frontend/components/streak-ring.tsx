import fire from "@/public/lotties/fire.json";
import { LottieIcon } from "@/components/ui/lottie-icon";
import { cn } from "@/lib/utils";
import { daysInCycle } from "@/lib/rewards";

const R = 52;
const CIRCUMFERENCE = 2 * Math.PI * R;

export function StreakRing({ streak, size = 220 }: { streak: number; size?: number }) {
  const milestone = 7;
  const progress = daysInCycle(streak) / milestone;
  const offset = CIRCUMFERENCE * (1 - progress);
  const isComplete = streak > 0 && streak % milestone === 0;
  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      <svg className="ring-svg absolute inset-0" viewBox="0 0 120 120" aria-hidden="true">
        <circle className="ring-track" cx="60" cy="60" r={R} />
        <circle className={cn("ring-progress", isComplete && "complete")}
          cx="60" cy="60" r={R}
          strokeDasharray={CIRCUMFERENCE} strokeDashoffset={offset} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <LottieIcon animationData={fire} size={34} />
        <span
          className="font-display font-bold tracking-[-0.06em] tabular-nums leading-none text-white mt-1"
          style={{ fontSize: size * 0.27, textShadow: "2px 2px 0 rgba(0,0,0,0.25)" }}
        >
          {streak}
        </span>
        <span className="font-sans text-[0.625rem] font-bold uppercase tracking-[0.18em] text-white/55 mt-0.5">
          day streak
        </span>
      </div>
    </div>
  );
}
