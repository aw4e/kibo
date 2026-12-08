import { Medal, Star, Coins, Gift, Trophy, Shield, Sparkles, Calendar, Target, DollarSign, Users, Award, Globe } from "lucide-react";
import { Card, CardContent, CardRow } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { RowIcon, SectionLabel, SkeletonRow } from "@/components/shared";
import { StreakCalendar } from "@/components/streak-calendar";
import { fmtAmt } from "@/lib/format";
import { nextMilestone, daysInCycle } from "@/lib/rewards";
import type { Kibo } from "@/hooks/useKibo";

const BADGE_LABEL = ["—", "Bronze", "Silver", "Gold", "Diamond"] as const;
const BADGE_BG    = ["", "bg-[#FDE68A]", "bg-[#E5E7EB]", "bg-[#FDE68A]", "bg-[#BAE6FD]"] as const;
const BADGE_ICON  = [null, Award, Medal, Trophy, Star] as const;

export function Overview({ kibo }: { kibo: Kibo }) {
  const {
    streak, longestStreak, totalDeposited, cUSDBalance, shields, badge, rewardsClaimed, isLoading, poolBalance, totalDepositors, depositHistory,
  } = kibo;
  const balanceAmount = cUSDBalance ? fmtAmt(cUSDBalance) : "—";

  return (
    <>
      {/* Stats snapshot - full width */}
      <div className="md:col-span-2">
        <div className="rounded-2xl border-[3px] border-[#09090B] shadow-[5px_5px_0_#09090B] overflow-hidden">
          <div className="grid grid-cols-2">
            {/* My Balance */}
            <div className="flex flex-col gap-1 px-5 py-4 bg-[#DCFCE7] border-b-2 border-r-2 border-[#09090B]">
              <div className="flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-[#15803D]" />
                <span className="font-sans text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#09090B]/50">My Balance</span>
              </div>
              <span className="font-display font-black text-[1.375rem] tracking-[-0.03em] tabular-nums leading-none text-[#15803D]">
                {balanceAmount}
                <span className="font-sans font-semibold text-[0.6875rem] text-[#09090B]/40 ml-1">cUSD</span>
              </span>
            </div>
            {/* My Savings */}
            <div className="flex flex-col gap-1 px-5 py-4 bg-[#EDE9FE] border-b-2 border-[#09090B]">
              <div className="flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-[#6D28D9]" />
                <span className="font-sans text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#09090B]/50">My Savings</span>
              </div>
              <span className="font-display font-black text-[1.375rem] tracking-[-0.03em] tabular-nums leading-none text-[#6D28D9]">
                {fmtAmt(totalDeposited)}
                <span className="font-sans font-semibold text-[0.6875rem] text-[#09090B]/40 ml-1">cUSD</span>
              </span>
            </div>
            {/* Global Pool */}
            <div className="flex flex-col gap-1 px-5 py-4 bg-[#DBEAFE] border-r-2 border-[#09090B]">
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span className="font-sans text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#09090B]/50">Global Pool</span>
              </div>
              <span className="font-display font-black text-[1.375rem] tracking-[-0.03em] tabular-nums leading-none text-[#1D4ED8]">
                {poolBalance ? fmtAmt(poolBalance) : "—"}
                <span className="font-sans font-semibold text-[0.6875rem] text-[#09090B]/40 ml-1">cUSD</span>
              </span>
            </div>
            {/* Total Savers */}
            <div className="flex flex-col gap-1 px-5 py-4 bg-[#FEF9C3]">
              <div className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#CA8A04]" />
                <span className="font-sans text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#09090B]/50">Total Savers</span>
              </div>
              <span className="font-display font-black text-[1.375rem] tracking-[-0.03em] tabular-nums leading-none text-[#CA8A04]">
                {totalDepositors || "—"}
                <span className="font-sans font-semibold text-[0.6875rem] text-[#09090B]/40 ml-1">wallets</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Overview - full width */}
      <div className="md:col-span-2">
        <SectionLabel>Overview</SectionLabel>
        <Card>
          <CardContent>
            {isLoading ? (
              <><SkeletonRow /><SkeletonRow /><SkeletonRow /><SkeletonRow /></>
            ) : (
              <>
                <CardRow>
                  <div className="flex items-center gap-3">
                    <RowIcon bg="bg-[#EDE9FE]"><Coins className="w-4 h-4 text-[#6D28D9]" /></RowIcon>
                    <span className="font-semibold">Total saved</span>
                  </div>
                  <span className="font-black text-[#6D28D9] tabular-nums">{fmtAmt(totalDeposited)} <span className="font-sans font-semibold text-[#09090B]/40 text-[0.8125rem]">cUSD</span></span>
                </CardRow>
                <CardRow>
                  <div className="flex items-center gap-3">
                    <RowIcon bg="bg-[#FEF9C3]"><Trophy className="w-4 h-4 text-[#CA8A04]" /></RowIcon>
                    <span className="font-semibold">Best streak</span>
                  </div>
                  <span className="font-black tabular-nums">{longestStreak} <span className="font-sans font-semibold text-[#09090B]/40 text-[0.8125rem]">days</span></span>
                </CardRow>
                <CardRow>
                  <div className="flex items-center gap-3">
                    <RowIcon bg="bg-[#DCFCE7]"><DollarSign className="w-4 h-4 text-[#15803D]" /></RowIcon>
                    <span className="font-semibold">cUSD balance</span>
                  </div>
                  <span className="font-sans font-semibold text-[#09090B]/50 tabular-nums">{balanceAmount}</span>
                </CardRow>
                <CardRow>
                  <div className="flex items-center gap-3">
                    <RowIcon bg="bg-[#DBEAFE]"><Shield className="w-4 h-4 text-[#1D4ED8]" /></RowIcon>
                    <span className="font-semibold">Shields</span>
                  </div>
                  <span className="font-black">
                    {shields > 0 ? `${shields}/3` : "—"}
                    {shields > 0 && <span className="font-sans text-[0.8125rem] font-semibold text-[#09090B]/35 ml-1">active</span>}
                  </span>
                </CardRow>
                <CardRow>
                  <div className="flex items-center gap-3">
                    <RowIcon bg={badge > 0 ? BADGE_BG[badge] : "bg-[#F3F4F6]"}>
                      {badge > 0 && BADGE_ICON[badge] ? (
                        (() => { const Icon = BADGE_ICON[badge]!; return <Icon className="w-4 h-4 text-[#6D28D9]" />; })()
                      ) : (
                        <Award className="w-4 h-4 text-[#09090B]/30" />
                      )}
                    </RowIcon>
                    <span className="font-semibold">Badge</span>
                  </div>
                  <span className={cn("font-black", badge > 0 ? "text-[#6D28D9]" : "text-[#09090B]/35 font-semibold")}>
                    {badge > 0 ? BADGE_LABEL[badge] : "None yet"}
                  </span>
                </CardRow>
                {rewardsClaimed > BigInt(0) && (
                  <CardRow>
                    <div className="flex items-center gap-3">
                      <RowIcon bg="bg-[#DCFCE7]"><Gift className="w-4 h-4 text-[#15803D]" /></RowIcon>
                      <span className="font-semibold">Rewards earned</span>
                    </div>
                    <span className="font-black text-[#15803D] tabular-nums">
                      +{fmtAmt(rewardsClaimed)} <span className="font-sans font-semibold text-[#09090B]/40 text-[0.8125rem]">cUSD</span>
                    </span>
                  </CardRow>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Streak Calendar */}
      {depositHistory.length > 0 && (
        <div className="md:col-span-2">
          <SectionLabel color="#7C3AED">30-Day Calendar</SectionLabel>
          <Card>
            <CardContent>
              <StreakCalendar depositHistory={depositHistory} />
            </CardContent>
          </Card>
        </div>
      )}

      {/* Progress */}
      <div>
        <SectionLabel color="#1D4ED8">Progress</SectionLabel>
        <Card>
          <CardContent>
            {isLoading ? (
              <><SkeletonRow /><SkeletonRow /><SkeletonRow /></>
            ) : (
              <>
                <CardRow>
                  <div className="flex items-center gap-3">
                    <RowIcon bg="bg-[#F5F3FF]"><Target className="w-4 h-4 text-[#6D28D9]" /></RowIcon>
                    <span className="font-semibold">Next milestone</span>
                  </div>
                  <span className="font-black tabular-nums">Day {nextMilestone(streak)}</span>
                </CardRow>
                <CardRow>
                  <div className="flex items-center gap-3">
                    <RowIcon bg="bg-[#EDE9FE]"><Sparkles className="w-4 h-4 text-[#6D28D9]" /></RowIcon>
                    <span className="font-semibold">Milestones hit</span>
                  </div>
                  <span className="font-black text-[#6D28D9] tabular-nums">{Math.floor(streak / 7)}</span>
                </CardRow>
                <CardRow>
                  <div className="flex items-center gap-3">
                    <RowIcon bg="bg-[#FEF9C3]"><Calendar className="w-4 h-4 text-[#CA8A04]" /></RowIcon>
                    <span className="font-semibold">Days this cycle</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 7 }).map((_, i) => (
                        <div key={i} className={cn("w-2.5 h-2.5 rounded-[3px] border border-[#09090B]",
                          i < (daysInCycle(streak)) ? "bg-[#FFE500]" : "bg-white")} />
                      ))}
                    </div>
                    <span className="font-black tabular-nums text-[0.875rem]">
                      {daysInCycle(streak)}/7
                    </span>
                  </div>
                </CardRow>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
