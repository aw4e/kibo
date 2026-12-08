import { cn } from "@/lib/utils";

export function StreakCalendar({
  depositHistory,
}: {
  depositHistory: Array<{ streak: number; timestamp: number; txHash: `0x${string}` }>;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const depositDays = new Set(
    depositHistory.map((d) => {
      const date = new Date(d.timestamp * 1000);
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    })
  );

  const days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (29 - i));
    return d;
  });

  const weekLabels = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className="px-5 py-4 flex flex-col gap-2">
      <div className="grid grid-cols-7 gap-1 mb-0.5">
        {weekLabels.map((l, i) => (
          <span key={i} className="text-center font-sans text-[0.5625rem] font-bold uppercase text-[#09090B]/25">
            {l}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {/* offset so first day lands on correct weekday */}
        {Array.from({ length: days[0].getDay() }).map((_, i) => (
          <div key={`pad-${i}`} />
        ))}
        {days.map((day) => {
          const isToday = day.getTime() === today.getTime();
          const has = depositDays.has(day.getTime());
          return (
            <div
              key={day.getTime()}
              title={day.toLocaleDateString(undefined, { month: "short", day: "numeric" })}
              className={cn(
                "aspect-square rounded-[4px] transition-colors",
                has
                  ? "bg-[#7C3AED] border-2 border-[#5B21B6]"
                  : isToday
                  ? "bg-white border-2 border-[#FFE500]"
                  : "bg-[#F3F4F6] border border-[#E5E7EB]"
              )}
            />
          );
        })}
      </div>
      <div className="flex items-center gap-3 mt-1">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-[3px] bg-[#7C3AED]" />
          <span className="font-sans text-[0.625rem] text-[#09090B]/40 font-medium">Deposited</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-[3px] bg-white border-2 border-[#FFE500]" />
          <span className="font-sans text-[0.625rem] text-[#09090B]/40 font-medium">Today</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-[3px] bg-[#F3F4F6] border border-[#E5E7EB]" />
          <span className="font-sans text-[0.625rem] text-[#09090B]/40 font-medium">Missed</span>
        </div>
      </div>
    </div>
  );
}
