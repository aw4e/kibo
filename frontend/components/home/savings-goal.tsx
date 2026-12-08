import { useState } from "react";
import { parseUnits } from "viem";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { SectionLabel } from "@/components/shared";
import { fmtAmt } from "@/lib/format";
import type { Kibo } from "@/hooks/useKibo";

export function SavingsGoal({ kibo }: { kibo: Kibo }) {
  const {
    totalDeposited, isTxLoading, savingsGoal, setGoal,
  } = kibo;
  const [goalInput, setGoalInput] = useState("");
  const goalPct = savingsGoal > BigInt(0)
    ? Math.min(100, Number((totalDeposited * BigInt(100)) / savingsGoal))
    : 0;

  return (
    <div>
      <SectionLabel color="#15803D">Savings Goal</SectionLabel>
      <Card>
        <CardContent>
          {savingsGoal > BigInt(0) ? (
            <div className="px-5 py-4 border-b-2 border-[#09090B] flex flex-col gap-3">
              <div className="flex justify-between text-[0.75rem]">
                <span className="font-black text-[#6D28D9]">{fmtAmt(totalDeposited)} cUSD</span>
                <span className="font-sans font-semibold text-[#09090B]/45">Goal: {fmtAmt(savingsGoal)} cUSD</span>
              </div>
              <Progress value={goalPct} />
              <p className="font-sans text-[0.6875rem] font-bold text-[#6D28D9] text-right">{goalPct}% complete</p>
            </div>
          ) : (
            <p className="font-sans px-5 py-4 text-[0.8125rem] font-medium text-[#09090B]/35 border-b-2 border-[#09090B]">
              No goal set yet. Set a target to track your progress.
            </p>
          )}
          <div className="flex gap-2 px-5 py-4">
            <Input type="number" min="0.01" step="0.01" placeholder="Target in cUSD"
              value={goalInput} onChange={(e) => setGoalInput(e.target.value)}
              className="[&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
            <Button size="sm" className="px-5 flex-shrink-0"
              onClick={() => { const v = parseFloat(goalInput); if (!v || v <= 0) return; setGoal(parseUnits(String(v), 18)); setGoalInput(""); }}
              disabled={isTxLoading || !goalInput}>
              Set
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
