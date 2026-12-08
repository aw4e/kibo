import { useState } from "react";
import { Copy, Check, Coins, Users, Link } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardRow } from "@/components/ui/card";
import { RowIcon, SectionLabel } from "@/components/shared";
import { fmtAmt, shortAddr } from "@/lib/format";
import type { Kibo } from "@/hooks/useKibo";

export function Referral({ kibo, address, refParam }: { kibo: Kibo; address: `0x${string}` | undefined; refParam: `0x${string}` }) {
  const {
    isTxLoading, deposit, pendingReferralReward, referrer, claimReferralReward, referralCount, totalReferralEarned,
  } = kibo;
  const [copied, setCopied] = useState(false);

  return (
    <div>
      <SectionLabel color="#CA8A04">Referral</SectionLabel>
      <Card>
        <CardContent>
          {referralCount > 0 && (
            <>
              <CardRow>
                <div className="flex items-center gap-3">
                  <RowIcon bg="bg-[#FEF9C3]"><Users className="w-4 h-4 text-[#CA8A04]" /></RowIcon>
                  <span className="font-semibold">Friends referred</span>
                </div>
                <span className="font-black text-[#CA8A04] tabular-nums">{referralCount}</span>
              </CardRow>
              <CardRow>
                <div className="flex items-center gap-3">
                  <RowIcon bg="bg-[#DCFCE7]"><Coins className="w-4 h-4 text-[#15803D]" /></RowIcon>
                  <span className="font-semibold">Total earned</span>
                </div>
                <span className="font-black text-[#15803D] tabular-nums">{fmtAmt(totalReferralEarned)} <span className="font-sans font-semibold text-[#09090B]/40 text-[0.8125rem]">cUSD</span></span>
              </CardRow>
            </>
          )}
          {referrer && (
            <CardRow>
              <div className="flex items-center gap-3">
                <RowIcon bg="bg-[#F5F3FF]"><Users className="w-4 h-4 text-[#6D28D9]" /></RowIcon>
                <span className="font-semibold">Referred by</span>
              </div>
              <span className="font-mono text-[0.75rem] text-[#09090B]/45">{shortAddr(referrer)}</span>
            </CardRow>
          )}
          {refParam !== "0x0000000000000000000000000000000000000000" &&
            refParam.toLowerCase() !== address?.toLowerCase() &&
            !referrer && (
            <div className="flex items-center gap-2 mx-5 my-3 px-3 py-2 bg-[#EDE9FE] rounded-xl border-[1.5px] border-[#09090B] text-[0.8125rem] text-[#6D28D9] font-bold">
              <Link className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Invite code: {shortAddr(refParam)}</span>
            </div>
          )}
          {pendingReferralReward > BigInt(0) && (
            <>
              <CardRow>
                <div className="flex items-center gap-3">
                  <RowIcon bg="bg-[#DCFCE7]"><Coins className="w-4 h-4 text-[#15803D]" /></RowIcon>
                  <span className="font-semibold">Referral reward</span>
                </div>
                <span className="font-black text-[#15803D] tabular-nums">+{fmtAmt(pendingReferralReward)} cUSD</span>
              </CardRow>
              <div className="px-5 pb-4 pt-1">
                <Button variant="success" onClick={claimReferralReward} disabled={isTxLoading}>Claim referral reward</Button>
              </div>
            </>
          )}
          <div className="px-5 py-4 border-t-2 border-[#09090B]">
            <p className="font-sans text-[0.75rem] font-medium text-[#09090B]/45 mb-3">
              Earn 5% of your friend&apos;s first deposit when they use your link.
            </p>
            <Button variant="ghost"
              onClick={() => {
                if (!address) return;
                navigator.clipboard.writeText(`${window.location.origin}?ref=${address}`);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              disabled={!address}>
              {copied ? <><Check className="h-4 w-4" /> Link copied!</> : <><Copy className="h-4 w-4" /> Copy invite link</>}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
