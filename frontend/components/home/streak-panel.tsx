import Image from "next/image";
import { Gift, HeartCrack, Zap, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { StreakRing } from "@/components/streak-ring";
import { fmtAmt, formatCountdown } from "@/lib/format";
import { nextMilestone, nextRewardAmt, daysInCycle, recoveryFee } from "@/lib/rewards";
import type { Kibo } from "@/hooks/useKibo";

export function StreakPanel({ kibo }: { kibo: Kibo }) {
  const {
    streak, longestStreak, totalDeposited, canClaim, nextDepositIn, shields, brokenStreak, isTxLoading, isLoading, deposit, recoverStreak,
  } = kibo;
  const countdown = formatCountdown(nextDepositIn);
  const isNewUser = !isLoading && streak === 0 && totalDeposited === BigInt(0);

  return (
    <>
      {isNewUser ? (
        <div className="rounded-2xl border-[3px] border-[#09090B] shadow-[5px_5px_0_#09090B] overflow-hidden bg-gradient-to-br from-[#EDE9FE] via-[#DDD6FE] to-[#DBEAFE]">
          <div className="px-6 pt-8 pb-7 flex flex-col items-center gap-4 text-center">
            <div className="animate-float">
              <Image src="/kibo.png" alt="Kibo" width={88} height={88} className="drop-shadow-lg" />
            </div>
            <div>
              <p className="font-display font-bold text-[1.625rem] tracking-[-0.025em] text-[#09090B]">Welcome to Kibo!</p>
              <p className="font-sans text-[0.875rem] text-[#09090B]/55 font-medium mt-1.5 leading-relaxed">
                Deposit as little as 0.0001 cUSD to<br />start your streak. Earn every 7 days.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border-[3px] border-[#09090B] shadow-[5px_5px_0_#09090B] overflow-hidden">
          {/* Ring area */}
          <div className="bg-gradient-to-br from-[#6D28D9] via-[#5B21B6] to-[#1D4ED8] px-6 pt-8 pb-6 flex flex-col items-center gap-4">
            {isLoading ? (
              <div className="w-[200px] h-[200px] rounded-full skeleton" />
            ) : (
              <StreakRing streak={streak} size={200} />
            )}

            {/* 7-dot cycle tracker */}
            {!isLoading && (
              <div className="flex items-center gap-[7px]">
                {Array.from({ length: 7 }, (_, i) => {
                  const cycle = daysInCycle(streak);
                  const filled = i < cycle;
                  const isCurrent = i === cycle - 1 && streak > 0;
                  return (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <div className={cn(
                        "rounded-full transition-all duration-300",
                        filled
                          ? "bg-[#FFE500] w-3 h-3 shadow-[0_0_8px_rgba(255,229,0,0.7)]"
                          : "bg-white/20 w-2.5 h-2.5",
                        isCurrent && "scale-125 ring-2 ring-[#FFE500]/50",
                      )} />
                      <span className="font-sans text-[0.5rem] font-bold text-white/30">{i + 1}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Status chip */}
            {!isLoading && (
              canClaim ? (
                <div className="flex items-center gap-2 bg-[#FFE500] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] rounded-full px-4 py-1.5">
                  <Gift className="w-3.5 h-3.5 text-[#09090B]" />
                  <span className="font-sans text-[0.8125rem] font-black text-[#09090B]">Reward ready to claim!</span>
                </div>
              ) : countdown ? (
                <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5">
                  <Clock className="w-3.5 h-3.5 text-white/50" />
                  <span className="font-sans text-[0.8125rem] font-bold text-white">{countdown}</span>
                  <span className="font-sans text-[0.75rem] text-white/40">until next deposit</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 bg-[#22C55E]/20 border border-[#22C55E]/50 rounded-full px-4 py-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
                  <span className="font-sans text-[0.8125rem] font-bold text-[#4ADE80]">
                    {streak === 0 ? "Start your streak!" : "Ready to deposit"}
                  </span>
                </div>
              )
            )}

            {/* Next reward hint */}
            {!isLoading && !canClaim && (
              <p className="font-sans text-[0.6875rem] text-white/35 -mt-1">
                Next reward <span className="text-white/60 font-bold">{nextRewardAmt(streak)} cUSD</span>
                {" "}at day <span className="text-white/60 font-bold">{nextMilestone(streak)}</span>
              </p>
            )}
          </div>

          {/* Colored stat bar */}
          <div className="grid grid-cols-3 border-t-[2px] border-[#09090B]">
            {[
              { label: "Best",    value: `${longestStreak}d`,                 bg: "bg-[#EDE9FE]", tc: "text-[#6D28D9]" },
              { label: "Shields", value: shields > 0 ? `${shields}/3` : "—", bg: "bg-[#DBEAFE]", tc: "text-[#1D4ED8]" },
              { label: "Saved",   value: fmtAmt(totalDeposited),              bg: "bg-[#DCFCE7]", tc: "text-[#15803D]" },
            ].map(({ label, value, bg, tc }, i) => (
              <div key={label} className={cn(
                "flex flex-col items-center py-4 gap-0.5",
                bg,
                i > 0 && "border-l-2 border-[#09090B]"
              )}>
                <span className={cn("font-display font-bold text-[1.375rem] tracking-[-0.03em] tabular-nums leading-none", tc)}>
                  {value}
                </span>
                <span className="font-sans text-[0.5625rem] font-bold uppercase tracking-[0.12em] text-[#09090B]/50 mt-0.5">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Streak recovery */}
      {!isLoading && brokenStreak > 0 && streak === 0 && (
        <div className="rounded-2xl border-[3px] border-[#F59E0B] shadow-[4px_4px_0_#F59E0B] bg-[#FFFBEB] overflow-hidden">
          <div className="p-5 flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <HeartCrack className="w-6 h-6 text-[#DC2626] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-bold text-[1.125rem] text-[#09090B]">Streak broken</p>
                <p className="font-sans text-[0.8125rem] text-[#09090B]/55 mt-0.5">
                  Pay {recoveryFee(brokenStreak).toFixed(4)} cUSD to restore your {brokenStreak}-day streak
                </p>
              </div>
            </div>
            <Button variant="warning" onClick={recoverStreak} disabled={isTxLoading}>
              <Zap className="w-4 h-4" />
              {isTxLoading ? "Processing…" : `Recover ${brokenStreak}-day streak`}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
