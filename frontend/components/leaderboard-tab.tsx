import { Trophy, Award, Flame, Mountain, Medal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { shortAddr } from "@/lib/format";

type LeaderboardData = readonly [readonly `0x${string}`[], readonly bigint[], readonly bigint[]];

export function LeaderboardTab({ leaderboard }: { leaderboard?: LeaderboardData }) {
  return (
  <div className="max-w-2xl mx-auto">
    {/* Ornamental header */}
    <div className="mb-8">
      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="font-sans font-black text-[0.6875rem] uppercase tracking-[0.2em] text-[#09090B]/30 mb-1">Global Rankings</p>
          <h2 className="font-display font-bold text-[2.75rem] tracking-[-0.03em] text-[#09090B] leading-none">
            Top <span className="font-serif italic font-semibold text-[#7C3AED]">Savers</span>
          </h2>
        </div>
        <Trophy className="w-14 h-14 text-[#CA8A04]/15 flex-shrink-0" />
      </div>
      <div className="h-[3px] rounded-full" style={{ background: "linear-gradient(to right, #FFE500, #7C3AED, transparent)" }} />
    </div>

    {leaderboard && leaderboard[0].length > 0 ? (
      <Card>
        <CardContent>
          {leaderboard[0].map((addr, i) => {
            const RankIcon = i === 0 ? Trophy : i === 1 ? Medal : i === 2 ? Award : null;
            const rankColor = i === 0 ? "text-[#CA8A04]" : i === 1 ? "text-[#6B7280]" : i === 2 ? "text-[#92400E]" : "text-[#09090B]/25";
            return (
              <div key={addr} className={cn(
                "flex items-center gap-4 px-5 py-4 min-h-[72px] border-t-2 border-[#09090B] first:border-t-0",
                i === 0 && "bg-[#FFFBEB]", i === 1 && "bg-[#F9FAFB]", i === 2 && "bg-[#FFF7ED]"
              )}>
                <div className={cn("w-9 flex items-center justify-center flex-shrink-0", rankColor)}>
                  {RankIcon ? <RankIcon className="w-6 h-6" /> : <span className="text-[1rem] font-black text-[#09090B]/25">#{i + 1}</span>}
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#EDE9FE] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] flex items-center justify-center text-[0.75rem] font-black text-[#6D28D9] flex-shrink-0">
                  {addr.slice(2, 4).toUpperCase()}
                </div>
                <span className="font-sans flex-1 text-[1rem] font-semibold tabular-nums truncate min-w-0 text-[#09090B]/60">
                  {shortAddr(addr)}
                </span>
                <div className="flex items-center gap-1.5 bg-[#FFE500] rounded-xl border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] px-3 py-1.5 flex-shrink-0">
                  <Flame className="w-4 h-4 text-[#09090B]" />
                  <span className="text-[1rem] font-black text-[#09090B] tabular-nums">{Number(leaderboard[1][i])}</span>
                  <span className="font-sans text-[0.6875rem] font-bold text-[#09090B]/50">days</span>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    ) : (
      <div className="flex flex-col items-center py-24 gap-5 border-2 border-[#09090B] shadow-[4px_4px_0_#09090B] rounded-2xl bg-white">
        <Mountain className="w-16 h-16 text-[#09090B]/12" />
        <div className="text-center">
          <p className="font-display font-bold text-[1.5rem] text-[#09090B]/25 tracking-[-0.02em]">No savers yet.</p>
          <p className="font-sans text-[0.9375rem] font-medium text-[#09090B]/30 mt-1">Be the first to reach the summit.</p>
        </div>
      </div>
    )}
  </div>
  );
}
