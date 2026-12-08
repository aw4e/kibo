import { useState } from "react";
import { Check, Flame, Share2, ExternalLink } from "lucide-react";
import { Card, CardContent, CardRow } from "@/components/ui/card";
import { RowIcon, SectionLabel } from "@/components/shared";
import { timeAgo, shortAddr } from "@/lib/format";
import type { Kibo } from "@/hooks/useKibo";

export function Activity({ kibo, address }: { kibo: Kibo; address: `0x${string}` | undefined }) {
  const {
    streak, depositHistory, activityFeed,
  } = kibo;
  const [copied, setCopied] = useState(false);

  return (
    <>
      {/* Deposit History */}
      {depositHistory.length > 0 && (
        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <SectionLabel color="#7C3AED">Deposit History</SectionLabel>
            <div className="flex items-center gap-2 mb-3">
              {/* Copy */}
              <button
                onClick={() => {
                  if (!address) return;
                  const origin = window.location.origin;
                  const refUrl = `${origin}?ref=${address}`;
                  const text = `🔥 ${streak}-day savings streak on Kibo!\nSaving on Celo every day → ${refUrl}`;
                  navigator.clipboard.writeText(text);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="flex items-center gap-1.5 text-[0.75rem] font-bold text-[#7C3AED] hover:opacity-70 transition-opacity"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                {copied ? "Copied!" : "Copy"}
              </button>
              {/* WhatsApp */}
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`🔥 ${streak}-day savings streak on Kibo! Save daily on Celo → ${typeof window !== "undefined" ? window.location.origin : ""}?ref=${address}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[0.75rem] font-bold text-[#25D366] hover:opacity-70 transition-opacity border-l border-[#09090B]/10 pl-2"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.116.551 4.099 1.518 5.829L.057 23.428a.5.5 0 0 0 .514.572l5.762-1.506A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.686-.506-5.218-1.387l-.374-.218-3.876 1.013 1.032-3.765-.235-.388A9.974 9.974 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
                WA
              </a>
              {/* Telegram */}
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(`${typeof window !== "undefined" ? window.location.origin : ""}?ref=${address}`)}&text=${encodeURIComponent(`🔥 ${streak}-day savings streak on Kibo! Save daily on Celo and earn every 7 days.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[0.75rem] font-bold text-[#229ED9] hover:opacity-70 transition-opacity border-l border-[#09090B]/10 pl-2"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                TG
              </a>
            </div>
          </div>
          <Card>
            <CardContent>
              {depositHistory.slice(0, 10).map((entry) => (
                <CardRow key={entry.txHash}>
                  <div className="flex items-center gap-3">
                    <RowIcon bg="bg-[#EDE9FE]">
                      <Flame className="w-4 h-4 text-[#7C3AED]" />
                    </RowIcon>
                    <div>
                      <span className="font-semibold">Day {entry.streak}</span>
                      <span className="font-sans text-[0.75rem] text-[#09090B]/40 ml-2">
                        {new Date(entry.timestamp * 1000).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                      </span>
                    </div>
                  </div>
                  <a
                    href={`https://celoscan.io/tx/${entry.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[0.75rem] font-bold text-[#7C3AED]/60 hover:text-[#7C3AED] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="font-mono">{entry.txHash.slice(0, 8)}…</span>
                  </a>
                </CardRow>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Activity Feed */}
      {activityFeed.length > 0 && (
        <div className="md:col-span-2">
          <SectionLabel color="#22C55E">Community Activity</SectionLabel>
          <Card>
            <CardContent>
              {activityFeed.map((entry) => (
                <CardRow key={entry.txHash}>
                  <div className="flex items-center gap-3">
                    <RowIcon bg="bg-[#DCFCE7]">
                      <Flame className="w-4 h-4 text-[#16A34A]" />
                    </RowIcon>
                    <div>
                      <span className="font-mono text-[0.75rem] font-bold">
                        {shortAddr(entry.user)}
                      </span>
                      <span className="font-sans text-[0.75rem] text-[#09090B]/40 ml-2">
                        day {entry.streak}
                      </span>
                    </div>
                  </div>
                  <span className="font-sans text-[0.7rem] text-[#09090B]/35">
                    {timeAgo(entry.timestamp)}
                  </span>
                </CardRow>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
