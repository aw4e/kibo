import Image from "next/image";
import { HeartCrack, Trophy, Shield, Calendar, Users, Award, Clock, Star, Medal } from "lucide-react";
import { cn } from "@/lib/utils";
import { KIBO_ADDRESS } from "@/lib/kibo-abi";

export function InfoTab() {
  return (
  <div className="max-w-3xl mx-auto flex flex-col gap-8 pb-8">

    {/* Editorial hero header */}
    <div className="relative overflow-hidden rounded-3xl border-[3px] border-[#09090B] shadow-[6px_6px_0_#09090B] bg-[#7C3AED]"
      style={{ backgroundImage: "radial-gradient(circle at 80% 50%, #6D28D9 0%, #7C3AED 60%)" }}>
      <div aria-hidden className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
      <div aria-hidden className="absolute -top-6 right-16 w-24 h-24 rounded-full bg-white/5 pointer-events-none" />
      <div aria-hidden className="absolute top-4 -right-4 w-16 h-16 rounded-full bg-[#FFE500]/15 pointer-events-none" />
      <div className="relative z-10 px-7 py-8 flex items-center gap-6">
        <Image src="/kibo.png" alt="Kibo" width={80} height={80} className="flex-shrink-0 drop-shadow-xl" />
        <div>
          <h2 className="font-display font-bold text-white text-[2.25rem] leading-none tracking-[-0.02em]">Kibo</h2>
          <p className="font-serif italic text-[#FFE500] text-[1.375rem] leading-none mt-1.5">Daily savings, on Celo.</p>
          <p className="font-sans text-white/60 text-[0.875rem] font-medium mt-2.5 leading-relaxed">
            0.0001–1 cUSD daily · 7-day streak cycles · Earn rewards
          </p>
        </div>
      </div>
    </div>

    {/* How it works */}
    <div>
      <div className="flex items-baseline gap-3 mb-4">
        <h3 className="font-display font-bold text-[1.75rem] tracking-[-0.025em] text-[#09090B] leading-none">
          How it <span className="font-serif italic font-semibold text-[#7C3AED]">works</span>
        </h3>
        <div className="flex-1 h-[2px] rounded-full" style={{ background: "linear-gradient(to right, #7C3AED40, transparent)" }} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { bg: "bg-[#DBEAFE]", border: "border-[#1D4ED8]", Icon: Calendar,  color: "text-[#1D4ED8]", label: "Daily deposit", val: "0.0001–1 cUSD" },
          { bg: "bg-[#FEF9C3]", border: "border-[#CA8A04]", Icon: Clock,      color: "text-[#CA8A04]", label: "Cooldown",      val: "20 hours" },
          { bg: "bg-[#DCFCE7]", border: "border-[#15803D]", Icon: Shield,     color: "text-[#15803D]", label: "Shields",       val: "Skip 1 day" },
          { bg: "bg-[#F5F3FF]", border: "border-[#6D28D9]", Icon: Users,      color: "text-[#6D28D9]", label: "Referral",      val: "5% of deposit" },
          { bg: "bg-[#FEE2E2]", border: "border-[#DC2626]", Icon: HeartCrack, color: "text-[#DC2626]", label: "Recovery fee",  val: "streak × 0.0001" },
          { bg: "bg-[#FEF9C3]", border: "border-[#CA8A04]", Icon: Trophy,     color: "text-[#CA8A04]", label: "Milestones",    val: "Every 7 days" },
        ].map(({ bg, border, Icon, color, label, val }) => (
          <div key={label} className={cn("rounded-2xl border-2 p-4 shadow-[3px_3px_0_#09090B]", bg, border)}>
            <div className={cn("w-8 h-8 rounded-xl border border-[#09090B]/15 bg-white/50 flex items-center justify-center mb-3")}>
              <Icon className={cn("w-4 h-4", color)} />
            </div>
            <p className="font-display font-bold text-[1.125rem] text-[#09090B] leading-tight">{val}</p>
            <p className="font-sans text-[0.75rem] font-medium text-[#09090B]/50 mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Reward tiers */}
    <div>
      <div className="flex items-baseline gap-3 mb-4">
        <h3 className="font-display font-bold text-[1.75rem] tracking-[-0.025em] text-[#09090B] leading-none">
          Reward <span className="font-serif italic font-semibold text-[#CA8A04]">tiers</span>
        </h3>
        <div className="flex-1 h-[2px] rounded-full" style={{ background: "linear-gradient(to right, #CA8A0440, transparent)" }} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { bg: "bg-[#DCFCE7]", border: "border-[#15803D]", Icon: Award,  iconColor: "text-[#CA8A04]", valColor: "text-[#15803D]", day: "Day 7",   val: "+0.005 cUSD", sub: "per cycle" },
          { bg: "bg-[#DBEAFE]", border: "border-[#1D4ED8]", Icon: Medal,  iconColor: "text-[#1D4ED8]", valColor: "text-[#1D4ED8]", day: "Day 14+", val: "+0.012 cUSD", sub: "per cycle" },
          { bg: "bg-[#FEF9C3]", border: "border-[#CA8A04]", Icon: Trophy, iconColor: "text-[#CA8A04]", valColor: "text-[#CA8A04]", day: "Day 35+", val: "+0.025 cUSD", sub: "per cycle" },
          { bg: "bg-[#F5F3FF]", border: "border-[#6D28D9]", Icon: Star,   iconColor: "text-[#6D28D9]", valColor: "text-[#6D28D9]", day: "Day 49+", val: "+0.05 cUSD",  sub: "per cycle" },
        ].map(({ bg, border, Icon, iconColor, valColor, day, val, sub }) => (
          <div key={day} className={cn("rounded-2xl border-2 p-4 shadow-[3px_3px_0_#09090B] flex flex-col gap-2", bg, border)}>
            <div className="w-8 h-8 rounded-xl border border-[#09090B]/15 bg-white/50 flex items-center justify-center">
              <Icon className={cn("w-4 h-4", iconColor)} />
            </div>
            <p className={cn("font-display font-bold text-[1.125rem] leading-tight", valColor)}>{val}</p>
            <div>
              <p className="font-sans text-[0.8125rem] font-black uppercase tracking-[0.08em] text-[#09090B] leading-none">{day}</p>
              <p className="font-sans text-[0.6875rem] text-[#09090B]/45 mt-0.5">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Badges */}
    <div>
      <div className="flex items-baseline gap-3 mb-4">
        <h3 className="font-display font-bold text-[1.75rem] tracking-[-0.025em] text-[#09090B] leading-none">
          <span className="font-serif italic font-semibold text-[#6D28D9]">Badges</span>
        </h3>
        <div className="flex-1 h-[2px] rounded-full" style={{ background: "linear-gradient(to right, #6D28D940, transparent)" }} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { Icon: Award,  iconColor: "text-[#CA8A04]", bg: "bg-[#FDE68A]", border: "border-[#CA8A04]", label: "Bronze",  days: "30 days",  labelColor: "text-[#92400E]" },
          { Icon: Medal,  iconColor: "text-[#6B7280]", bg: "bg-[#E5E7EB]", border: "border-[#6B7280]", label: "Silver",  days: "90 days",  labelColor: "text-[#374151]" },
          { Icon: Trophy, iconColor: "text-[#CA8A04]", bg: "bg-[#FDE68A]", border: "border-[#CA8A04]", label: "Gold",    days: "180 days", labelColor: "text-[#92400E]" },
          { Icon: Star,   iconColor: "text-[#3B82F6]", bg: "bg-[#BAE6FD]", border: "border-[#1D4ED8]", label: "Diamond", days: "365 days", labelColor: "text-[#1D4ED8]" },
        ].map(({ Icon, iconColor, bg, border, label, days, labelColor }) => (
          <div key={label} className={cn("rounded-2xl border-2 p-4 shadow-[3px_3px_0_#09090B] flex flex-col items-center text-center gap-2", bg, border)}>
            <div className="w-10 h-10 rounded-2xl bg-white/60 border border-[#09090B]/15 flex items-center justify-center">
              <Icon className={cn("w-5 h-5", iconColor)} />
            </div>
            <p className={cn("font-display font-bold text-[1rem] leading-tight", labelColor)}>{label}</p>
            <p className="font-sans text-[0.75rem] font-medium text-[#09090B]/50 leading-tight">{days}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Contract */}
    <div>
      <div className="flex items-baseline gap-3 mb-4">
        <h3 className="font-display font-bold text-[1.75rem] tracking-[-0.025em] text-[#09090B] leading-none">Contract</h3>
        <div className="flex-1 h-[2px] rounded-full" style={{ background: "linear-gradient(to right, #09090B20, transparent)" }} />
      </div>
      <div className="rounded-2xl border-2 border-[#09090B] shadow-[4px_4px_0_#09090B] bg-white p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span className="font-sans text-[0.8125rem] font-bold text-[#09090B]">Celo Mainnet</span>
          </div>
          <span className="bg-[#DCFCE7] text-[#15803D] text-[0.6875rem] font-black px-2.5 py-1 rounded-lg border border-[#09090B]">Live</span>
        </div>
        <div className="bg-[#F7F5FF] rounded-xl border border-[#7C3AED]/20 px-4 py-3">
          <span className="font-mono text-[0.75rem] text-[#7C3AED] break-all leading-relaxed select-all">
            {KIBO_ADDRESS}
          </span>
        </div>
        <p className="font-sans text-[0.75rem] text-[#09090B]/35 mt-2.5 font-medium">Tap address to select all and copy.</p>
      </div>
    </div>

  </div>
  );
}
