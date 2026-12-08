/* Hallmark · macrostructure: Letter · tone: neobrutalist-editorial · anchor hue: purple
 * display: Space Grotesk · accent-italic: Cormorant Garamond · body: DM Sans
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";
import confetti from "canvas-confetti";
import { AccentStripe } from "@/components/shared";
import { Activity } from "@/components/home/activity";
import { DepositPanel } from "@/components/home/deposit-panel";
import { Overview } from "@/components/home/overview";
import { Referral } from "@/components/home/referral";
import { SavingsGoal } from "@/components/home/savings-goal";
import { Sponsor } from "@/components/home/sponsor";
import { StreakPanel } from "@/components/home/streak-panel";
import { InfoTab } from "@/components/info-tab";
import { Landing } from "@/components/landing";
import { LeaderboardTab } from "@/components/leaderboard-tab";
import { NavBar, type Tab } from "@/components/nav-bar";
import { Toaster } from "@/components/ui/toast";
import { useKibo } from "@/hooks/useKibo";
import { useToast } from "@/hooks/useToast";

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<Tab>("home");
  const [refParam, setRefParam] = useState<`0x${string}`>(ZERO_ADDRESS);
  const { toasts, addToast, removeToast } = useToast();
  const prevCanClaim = useRef(false);
  const prevTxConfirmed = useRef(false);

  const isMiniPay = typeof window !== "undefined" && !!(window as any).ethereum?.isMiniPay;

  useEffect(() => {
    setMounted(true);
    const r = new URLSearchParams(window.location.search).get("ref");
    if (r && /^0x[0-9a-fA-F]{40}$/.test(r)) setRefParam(r as `0x${string}`);
  }, []);

  const kibo = useKibo();
  const { streak, canClaim, error, clearError, txConfirmed, leaderboard } = kibo;

  // Toast on error
  useEffect(() => {
    if (error) { addToast(error, "error"); clearError(); }
  }, [error]);

  // Toast + confetti on tx success
  useEffect(() => {
    if (txConfirmed && !prevTxConfirmed.current) {
      addToast("Transaction confirmed!", "success");
    }
    prevTxConfirmed.current = !!txConfirmed;
  }, [txConfirmed]);

  // Confetti when milestone unlocked
  useEffect(() => {
    if (canClaim && !prevCanClaim.current) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.55 }, colors: ["#7C3AED", "#FFE500", "#22C55E", "#3B82F6"] });
    }
    prevCanClaim.current = canClaim;
  }, [canClaim]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-[3px] border-[#7C3AED] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isConnected) {
    return <Landing isMiniPay={isMiniPay} onConnect={() => connect({ connector: injected() })} />;
  }

  return (
    <div
      className="min-h-screen overflow-x-clip"
      style={{
        background: "#F7F5FF",
        backgroundImage: "radial-gradient(circle, rgba(109,40,217,0.06) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <AccentStripe height={6} />

      <NavBar tab={tab} onTabChange={setTab} streak={streak} address={address} onDisconnect={() => disconnect()} />

      <Toaster toasts={toasts} onRemove={removeToast} />

      <main className="max-w-screen-xl mx-auto px-6 py-8">
        {tab === "home" && (
          <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
            {/* Left col: streak hero + actions */}
            <div className="flex flex-col gap-4">
              <StreakPanel kibo={kibo} />
              <DepositPanel kibo={kibo} address={address} refParam={refParam} onError={(m) => addToast(m, "error")} />
            </div>

            {/* Right col: dashboard cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 content-start">
              <Overview kibo={kibo} />
              <SavingsGoal kibo={kibo} />
              <Referral kibo={kibo} address={address} refParam={refParam} />
              <Sponsor kibo={kibo} address={address} />
              <Activity kibo={kibo} address={address} />
            </div>
          </div>
        )}
        {tab === "leaderboard" && <LeaderboardTab leaderboard={leaderboard} />}
        {tab === "settings" && <InfoTab />}
      </main>
    </div>
  );
}
