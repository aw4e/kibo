import { useState } from "react";
import { formatUnits, parseUnits } from "viem";
import { Coins, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Kibo } from "@/hooks/useKibo";

export function DepositPanel({ kibo, address, refParam, onError }: { kibo: Kibo; address: `0x${string}` | undefined; refParam: `0x${string}`; onError: (message: string) => void }) {
  const {
    totalDeposited, canDeposit, canClaim, isTxLoading, deposit, claimReward, withdraw,
  } = kibo;
  const [depositInput, setDepositInput] = useState("");
  const savedAmount = parseFloat(formatUnits(totalDeposited, 18));

  return (
    <div className="flex flex-col gap-2.5">
      {canClaim && (
        <Button variant="success" onClick={claimReward} disabled={isTxLoading}>
          <Gift className="w-4 h-4" />
          Claim milestone reward
        </Button>
      )}
      {/* Deposit amount + button */}
      <div className="rounded-2xl border-[3px] border-[#09090B] shadow-[4px_4px_0_#09090B] overflow-hidden bg-white">
        {/* Purple header */}
        <div className="px-4 py-3 bg-[#7C3AED]">
          <span className="font-sans font-black text-[0.75rem] uppercase tracking-[0.12em] text-white">Deposit Amount</span>
        </div>
        {/* Big amount input */}
        <div className="px-4 pt-4 pb-3 flex items-baseline gap-2 border-b-2 border-[#09090B]">
          <Input
            type="number" min="0" step="any"
            value={depositInput}
            onChange={(e) => setDepositInput(e.target.value)}
            placeholder="0.00"
            className="font-display font-bold tracking-[-0.04em] border-0 shadow-none p-0 h-auto bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            style={{ fontSize: "2.25rem", lineHeight: 1 }}
            disabled={!canDeposit || isTxLoading}
          />
          <span className="font-sans text-[0.875rem] font-black text-[#09090B]/30 uppercase tracking-[0.1em] flex-shrink-0">cUSD</span>
        </div>
        {/* Quick amounts */}
        <div className="flex gap-2 px-4 pt-3 pb-2">
          {["0.001", "0.01", "0.1", "1"].map((v) => (
            <button key={v}
              onClick={() => setDepositInput(v)}
              className={cn(
                "flex-1 py-2 rounded-xl border-[1.5px] border-[#09090B] font-sans font-black text-[0.8125rem] transition-all",
                depositInput === v
                  ? "bg-[#09090B] text-white"
                  : "bg-[#F3F4F6] text-[#09090B] shadow-[1.5px_1.5px_0_#09090B] hover:bg-[#E5E7EB]"
              )}
            >{v}</button>
          ))}
        </div>
        {/* Deposit button */}
        <div className="px-4 py-4">
          <Button
            className="w-full h-[52px] text-[1rem]"
            onClick={() => {
              const v = parseFloat(depositInput);
              if (!v || v <= 0) return;
              if (v < 0.0001 || v > 1) {
                onError("Amount must be 0.0001–1 cUSD");
                return;
              }
              // Self-referral: silently drop ref (hook also guards)
              const effectiveRef: `0x${string}` =
                refParam.toLowerCase() === address?.toLowerCase()
                  ? "0x0000000000000000000000000000000000000000"
                  : refParam;
              deposit(parseUnits(String(v), 18), effectiveRef);
            }}
            disabled={!canDeposit || isTxLoading || !depositInput || parseFloat(depositInput) <= 0}
          >
            <Coins className="w-4 h-4" />
            {isTxLoading ? "Processing…" : `Deposit ${depositInput || "0"} cUSD`}
          </Button>
        </div>
      </div>
      {savedAmount > 0 && (
        <Button variant="ghost" onClick={withdraw} disabled={isTxLoading}>
          Withdraw savings
        </Button>
      )}
    </div>
  );
}
