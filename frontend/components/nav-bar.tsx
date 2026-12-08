import { useEffect, useState } from "react";
import Image from "next/image";
import { Pencil, Flame, BarChart2, Settings, Home as HomeIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { shortAddr } from "@/lib/format";

export type Tab = "home" | "leaderboard" | "settings";

const TABS: { id: Tab; Icon: React.ElementType; label: string }[] = [
  { id: "home",        Icon: HomeIcon, label: "Home"  },
  { id: "leaderboard", Icon: BarChart2, label: "Board" },
  { id: "settings",    Icon: Settings, label: "Info"  },
];

interface NavBarProps {
  tab: Tab;
  onTabChange: (tab: Tab) => void;
  streak: number;
  address?: `0x${string}`;
  onDisconnect: () => void;
}

export function NavBar({ tab, onTabChange, streak, address, onDisconnect }: NavBarProps) {
  const [displayName, setDisplayName] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("kibo:displayName");
    if (saved) setDisplayName(saved);
  }, []);

  function saveName() {
    const trimmed = nameInput.trim().slice(0, 20);
    if (trimmed) {
      localStorage.setItem("kibo:displayName", trimmed);
      setDisplayName(trimmed);
    } else {
      localStorage.removeItem("kibo:displayName");
      setDisplayName("");
    }
    setEditingName(false);
  }

  return (
<nav className="sticky top-0 z-[100] bg-white border-b-2 border-[#09090B]">
  <div className="max-w-screen-xl mx-auto flex items-center justify-between px-3 sm:px-6 h-[56px] sm:h-[60px]">

    {/* Logo + nav tabs */}
    <div className="flex items-center gap-6 lg:gap-8">
      <div className="flex items-center gap-2">
        <Image src="/kibo.png" alt="Kibo" width={30} height={30}
          className="rounded-lg border-2 border-[#09090B] shadow-[1.5px_1.5px_0_#09090B] flex-shrink-0" />
        <span className="font-display font-bold text-[1.75rem] tracking-[-0.02em] text-[#09090B]">Kibo</span>
      </div>

      <div className="flex items-center gap-0.5" role="tablist">
        {TABS.map(({ id, Icon, label }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => onTabChange(id)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-xl font-sans font-semibold text-[0.9375rem] transition-all duration-100",
              tab === id
                ? "bg-[#09090B] text-white"
                : "text-[#09090B]/45 hover:text-[#09090B] hover:bg-[#09090B]/5"
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </div>

    {/* Right: streak badge + profile */}
    <div className="flex items-center gap-2">
      {streak > 0 && (
        <span className="hidden sm:flex items-center gap-1.5 bg-[#FFE500] border-[1.5px] border-[#09090B] shadow-[1.5px_1.5px_0_#09090B] rounded-xl px-2.5 py-1.5 font-black text-[0.75rem] text-[#09090B]">
          <Flame className="w-3.5 h-3.5" />
          {streak}d
        </span>
      )}
      {editingName ? (
        <input
          autoFocus
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onBlur={saveName}
          onKeyDown={(e) => { if (e.key === "Enter") saveName(); if (e.key === "Escape") setEditingName(false); }}
          placeholder="Your name…"
          maxLength={20}
          className="font-sans text-[0.6875rem] font-bold bg-[#09090B] text-white rounded-xl px-3 py-1.5 w-[110px] outline-none ring-2 ring-[#7C3AED]"
        />
      ) : (
        <div className="flex items-center gap-1">
          <button
            onClick={() => onDisconnect()}
            title="Disconnect wallet"
            className="font-sans text-[0.6875rem] font-bold bg-[#09090B] text-white rounded-xl px-3 py-1.5 hover:bg-[#222] transition-colors duration-75 active:scale-95 max-w-[120px] truncate"
          >
            {displayName || shortAddr(address)}
          </button>
          <button
            onClick={() => { setNameInput(displayName); setEditingName(true); }}
            title="Edit display name"
            className="text-[#09090B]/35 hover:text-[#09090B] transition-colors p-1 rounded-lg hover:bg-[#09090B]/5"
          >
            <Pencil className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  </div>
</nav>
  );
}
