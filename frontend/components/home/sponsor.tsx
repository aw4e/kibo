import { useState } from "react";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SectionLabel } from "@/components/shared";
import type { Kibo } from "@/hooks/useKibo";

export function Sponsor({ kibo, address }: { kibo: Kibo; address: `0x${string}` | undefined }) {
  const {
    streak, isTxLoading, deposit, depositFor,
  } = kibo;
  const [sponsorAddr, setSponsorAddr] = useState("");
  const sponsorAddrValid =
    /^0x[0-9a-fA-F]{40}$/.test(sponsorAddr) &&
    sponsorAddr.toLowerCase() !== address?.toLowerCase();

  return (
    <div>
      <SectionLabel color="#DC2626">Sponsor a Friend</SectionLabel>
      <Card>
        <CardContent>
          <p className="font-sans px-5 pt-4 pb-3 text-[0.8125rem] font-medium text-[#09090B]/50 leading-relaxed border-b-2 border-[#09090B]">
            Pay cUSD on behalf of another address — boosts their streak without them spending anything.
          </p>
          <div className="px-5 py-4 flex flex-col gap-3">
            <Input placeholder="0x… wallet address" value={sponsorAddr}
              onChange={(e) => setSponsorAddr(e.target.value)}
              error={!!(sponsorAddr && !sponsorAddrValid)} spellCheck={false} className="font-mono text-sm" />
            {sponsorAddr && !sponsorAddrValid && (
              <p className="font-sans text-[0.75rem] font-bold text-[#DC2626]">
                {sponsorAddr.toLowerCase() === address?.toLowerCase()
                  ? "Cannot sponsor yourself"
                  : "Invalid address"}
              </p>
            )}
            <Button onClick={() => { if (!sponsorAddrValid) return; depositFor(sponsorAddr as `0x${string}`); setSponsorAddr(""); }}
              disabled={isTxLoading || !sponsorAddrValid}>
              <Users className="w-4 h-4" />
              {isTxLoading ? "Processing…" : "Sponsor deposit"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
