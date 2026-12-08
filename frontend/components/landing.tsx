import Image from "next/image";
import { Wallet, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import { AccentStripe } from "@/components/shared";

export function Landing({ isMiniPay, onConnect }: { isMiniPay: boolean; onConnect: () => void }) {
  return (
  <div className="min-h-screen overflow-x-clip flex flex-col bg-[#FAFAF8]">
    <AccentStripe height={8} />

    {/* Nav */}
    <header className="border-b-2 border-[#09090B] bg-white sticky top-0 z-20">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 sm:px-6 h-[60px] sm:h-[68px]">
        <div className="flex items-center gap-2">
          <Image src="/kibo.png" width={32} height={32} alt="Kibo"
            className="rounded-[8px] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B]" />
          <span className="font-display font-bold text-[1.75rem] sm:text-[2rem] tracking-[-0.02em] text-[#09090B]">Kibo</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline font-sans text-[0.75rem] font-semibold text-[#09090B]/35 uppercase tracking-[0.12em]">
            Non-custodial · Open source
          </span>
          <div className="flex items-center gap-1.5 bg-[#DCFCE7] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] rounded-full px-2.5 sm:px-3 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
            <span className="font-sans text-[0.625rem] sm:text-[0.6875rem] font-black uppercase tracking-[0.1em] text-[#15803D]">
              Live · Celo
            </span>
          </div>
        </div>
      </div>
    </header>

    {/* Hero */}
    <section
      className="relative overflow-hidden flex-1"
      style={{
        background: "#F7F5FF",
        backgroundImage: "radial-gradient(circle, rgba(124,58,237,0.07) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      {/* Decorative giant letterform */}
      <div
        aria-hidden
        className="absolute right-[-2%] top-[-5%] select-none pointer-events-none leading-none"
        style={{ fontSize: "min(60vw, 560px)", opacity: 0.04, fontFamily: "var(--font-cormorant)", fontWeight: 700, color: "#7C3AED", lineHeight: 1 }}
      >K</div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-10 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">

        {/* Left: typographic hero */}
        <div>
          <div className="inline-flex items-center gap-2 bg-[#EDE9FE] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
            <span className="font-sans text-[0.6875rem] font-black uppercase tracking-[0.16em] text-[#6D28D9]">
              DeFi Savings · Celo Network
            </span>
          </div>

          <h1
            className="font-display font-bold text-[#09090B] leading-[0.92] tracking-[-0.02em] [overflow-wrap:anywhere] min-w-0"
            style={{ fontSize: "clamp(3.25rem, 8.5vw, 7.5rem)" }}
          >
            Daily<br />Savings<br />
            <span style={{
              textDecoration: "underline",
              textDecorationColor: "#FFE500",
              textDecorationThickness: "10px",
              textUnderlineOffset: "6px",
            }}>Streak.</span>
          </h1>

          <p
            className="font-serif italic font-semibold text-[#7C3AED] leading-tight mt-6"
            style={{ fontSize: "clamp(1.5rem, 4vw, 3.25rem)" }}
          >
            On Celo.
          </p>

          <p className="font-sans text-[1.0625rem] font-medium text-[#09090B]/50 leading-[1.7] mt-6 max-w-[36ch]">
            Save 0.0001–1 cUSD daily. Build a streak.<br />
            Earn rewards every 7 days on Celo mainnet.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <button
              onClick={onConnect}
              className="h-[66px] px-10 bg-[#FFE500] text-[#09090B] font-black text-[1.1875rem] rounded-2xl border-[3px] border-[#09090B] shadow-[6px_6px_0_#09090B] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_#09090B] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none transition-all duration-75 flex items-center gap-2.5 flex-shrink-0"
            >
              <Wallet className="w-5 h-5" />
              {isMiniPay ? "Open in MiniPay" : "Connect Wallet"}
            </button>
            {isMiniPay ? (
              <div className="flex items-center gap-2 bg-[#DCFCE7] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] rounded-full px-3 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                <span className="font-sans text-[0.6875rem] font-black uppercase tracking-[0.1em] text-[#15803D]">MiniPay detected</span>
              </div>
            ) : (
              <p className="font-sans text-[0.8125rem] font-medium text-[#09090B]/35 leading-relaxed">
                Works with MiniPay<br className="hidden sm:block" /> or any injected wallet
              </p>
            )}
          </div>
        </div>

        {/* Right: mascot + floating chips + stat cards */}
        <div className="flex flex-col items-center lg:items-end gap-6">
          {/* Mascot with floating token chips */}
          <div className="relative">
            {/* cUSD chip */}
            <div className="absolute -top-5 -left-8 z-10 animate-float-sm">
              <div className="bg-white border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] rounded-full px-3 py-1.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                <span className="font-display font-black text-[0.75rem] text-[#09090B]">cUSD</span>
              </div>
            </div>
            {/* Streak chip */}
            <div className="absolute -top-3 -right-8 z-10 animate-float-sm" style={{ animationDelay: "0.65s" }}>
              <div className="bg-[#EDE9FE] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] rounded-xl px-2.5 py-1.5 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span className="font-display font-black text-[0.75rem] text-[#7C3AED]">Streak</span>
              </div>
            </div>
            {/* Celo chip */}
            <div className="absolute -bottom-4 -right-6 z-10 animate-float" style={{ animationDelay: "1.2s" }}>
              <div className="bg-[#FFE500] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] rounded-full px-3 py-1.5">
                <span className="font-display font-black text-[0.75rem] text-[#09090B]">Celo ↗</span>
              </div>
            </div>

            <div className="animate-float">
              <div className="bg-[#FFE500] rounded-3xl p-5 inline-flex border-[3px] border-[#09090B] shadow-[10px_10px_0_#09090B]">
                <Image src="/kibo.png" alt="Kibo" width={150} height={150} className="object-cover block" priority />
              </div>
            </div>
          </div>

          {/* Stat cards — staggered float */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-[360px]">
            {[
              { val: "0.0001 cUSD", sub: "daily minimum", bg: "bg-[#FFFBEB]", tc: "text-[#CA8A04]" },
              { val: "7 days",    sub: "per cycle",      bg: "bg-[#EDE9FE]", tc: "text-[#7C3AED]" },
              { val: "20 hours",  sub: "cooldown",        bg: "bg-[#DBEAFE]", tc: "text-[#1D4ED8]" },
              { val: "3 shields", sub: "protection",      bg: "bg-[#DCFCE7]", tc: "text-[#15803D]" },
            ].map(({ val, sub, bg, tc }, i) => (
              <div key={sub}
                className={cn("rounded-xl border-2 border-[#09090B] shadow-[3px_3px_0_#09090B] p-4 animate-float-sm", bg)}
                style={{ animationDelay: `${i * 0.28}s` }}
              >
                <p className={cn("font-display font-bold text-[1.5rem] leading-none tracking-[-0.02em]", tc)}>{val}</p>
                <p className="font-sans text-[0.75rem] font-medium text-[#09090B]/45 mt-2">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="border-t-2 border-[#09090B] bg-white">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-14">
        <div className="flex items-center gap-4 mb-10">
          <p className="font-sans font-black text-[0.75rem] uppercase tracking-[0.22em] text-[#09090B]/30 flex-shrink-0">How it works</p>
          <div className="flex-1 h-[1.5px] bg-[#09090B]/10" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {[
            { num: "01", heading: "Connect & deposit", body: "Deposit 0.0001–1 cUSD daily. 20-hour cooldown between deposits keeps it intentional.", color: "#7C3AED" },
            { num: "02", heading: "Build your streak",  body: "Every day you deposit extends your streak. Miss a day? Use a shield to protect it safely.", color: "#3B82F6" },
            { num: "03", heading: "Claim rewards",      body: "Reach 7-day milestones to claim cUSD rewards. Longer streaks earn bigger bonuses.", color: "#22C55E" },
          ].map(({ num, heading, body, color }) => (
            <div key={num} className="flex flex-col gap-3">
              <div className="flex items-end gap-3 mb-1">
                <span
                  className="font-display font-bold tabular-nums flex-shrink-0"
                  style={{ fontSize: "5.5rem", lineHeight: 1, color: `${color}20` }}
                >{num}</span>
                <div className="mb-3 flex-1 h-[2px]" style={{ background: `${color}30` }} />
              </div>
              <p className="font-display font-bold text-[1.5rem] tracking-[-0.02em] text-[#09090B]">{heading}</p>
              <p className="font-sans text-[1rem] font-medium text-[#09090B]/45 leading-[1.65]">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="border-t-2 border-[#09090B] bg-[#F7F5FF]">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src="/kibo.png" width={24} height={24} alt="" className="rounded-md opacity-35" />
          <span className="font-display font-bold text-[#09090B]/30 text-[1.125rem] tracking-[-0.02em]">Kibo</span>
        </div>
        <div className="hidden sm:flex items-center gap-5">
          {["Non-custodial", "Open source", "Celo Mainnet"].map((item, i) => (
            <div key={item} className="flex items-center gap-5">
              {i > 0 && <span className="w-1 h-1 rounded-full bg-[#09090B]/15" />}
              <span className="font-sans text-[0.6875rem] font-bold text-[#09090B]/30 uppercase tracking-[0.12em]">{item}</span>
            </div>
          ))}
        </div>
        <span className="sm:hidden font-sans text-[0.625rem] font-bold text-[#09090B]/30 uppercase tracking-[0.12em]">
          Celo Mainnet
        </span>
      </div>
    </footer>
  </div>
  );
}
