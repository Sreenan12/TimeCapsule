import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds, isPast } from "date-fns";

export interface CountdownCardProps {
  id: string;
  name: string;
  targetDate: string;
  theme?: string;
  fontFamily?: string;
  customBgColor?: string;
  customTextColor?: string;
  customAccentColor?: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const THEME_PRESETS: Record<string, { bg: string; text: string; accent: string; gradient: string }> = {
  midnight: {
    bg: "220 20% 12%",
    text: "0 0% 95%",
    accent: "280 80% 65%",
    gradient: "from-purple-500/20 to-blue-500/20",
  },
  ocean: {
    bg: "200 60% 20%",
    text: "0 0% 95%",
    accent: "190 75% 55%",
    gradient: "from-cyan-500/20 to-blue-600/20",
  },
  sunset: {
    bg: "10 25% 15%",
    text: "0 0% 95%",
    accent: "25 95% 53%",
    gradient: "from-orange-500/20 to-pink-500/20",
  },
  forest: {
    bg: "140 30% 15%",
    text: "0 0% 95%",
    accent: "142 70% 45%",
    gradient: "from-green-500/20 to-emerald-600/20",
  },
  neon: {
    bg: "0 0% 8%",
    text: "0 0% 95%",
    accent: "320 100% 60%",
    gradient: "from-pink-500/20 to-purple-500/20",
  },
  rose: {
    bg: "340 40% 18%",
    text: "0 0% 95%",
    accent: "340 80% 65%",
    gradient: "from-rose-500/20 to-pink-500/20",
  },
  minimal: {
    bg: "0 0% 98%",
    text: "0 0% 20%",
    accent: "0 0% 20%",
    gradient: "from-gray-200/50 to-gray-300/50",
  },
  charcoal: {
    bg: "0 0% 6%",
    text: "0 0% 95%",
    accent: "0 0% 64%",
    gradient: "from-gray-700/20 to-gray-800/20",
  },
  deepspace: {
    bg: "230 45% 8%",
    text: "0 0% 95%",
    accent: "262 83% 58%",
    gradient: "from-purple-600/20 to-indigo-900/20",
  },
  latte: {
    bg: "35 20% 93%",
    text: "30 20% 30%",
    accent: "30 25% 52%",
    gradient: "from-amber-200/30 to-orange-200/30",
  },
  sand: {
    bg: "35 25% 85%",
    text: "30 25% 25%",
    accent: "35 35% 55%",
    gradient: "from-yellow-200/30 to-amber-300/30",
  },
  pearl: {
    bg: "210 20% 98%",
    text: "210 20% 25%",
    accent: "215 15% 45%",
    gradient: "from-slate-100/40 to-gray-200/40",
  },
  slate: {
    bg: "210 40% 92%",
    text: "215 25% 27%",
    accent: "215 20% 35%",
    gradient: "from-slate-300/30 to-slate-400/30",
  },
  ivory: {
    bg: "60 100% 97%",
    text: "45 50% 25%",
    accent: "45 80% 50%",
    gradient: "from-yellow-100/40 to-amber-100/40",
  },
  graphite: {
    bg: "0 0% 11%",
    text: "0 0% 90%",
    accent: "0 0% 90%",
    gradient: "from-gray-600/15 to-gray-700/15",
  },
  lavender: {
    bg: "280 35% 17%",
    text: "0 0% 95%",
    accent: "280 35% 75%",
    gradient: "from-purple-400/20 to-pink-400/20",
  },
  sage: {
    bg: "120 10% 18%",
    text: "0 0% 95%",
    accent: "100 30% 65%",
    gradient: "from-green-400/20 to-lime-500/20",
  },
  crimson: {
    bg: "0 50% 8%",
    text: "0 0% 95%",
    accent: "0 72% 51%",
    gradient: "from-red-600/20 to-rose-700/20",
  },
  navy: {
    bg: "214 80% 10%",
    text: "0 0% 95%",
    accent: "213 94% 68%",
    gradient: "from-blue-500/20 to-indigo-600/20",
  },
  emerald: {
    bg: "150 60% 9%",
    text: "0 0% 95%",
    accent: "160 84% 39%",
    gradient: "from-emerald-500/20 to-green-600/20",
  },
  amber: {
    bg: "32 95% 7%",
    text: "0 0% 95%",
    accent: "38 92% 50%",
    gradient: "from-amber-500/20 to-orange-600/20",
  },
  teal: {
    bg: "180 100% 8%",
    text: "0 0% 95%",
    accent: "173 80% 40%",
    gradient: "from-teal-500/20 to-cyan-600/20",
  },
  indigo: {
    bg: "243 75% 10%",
    text: "0 0% 95%",
    accent: "239 84% 67%",
    gradient: "from-indigo-500/20 to-purple-600/20",
  },
  cream: {
    bg: "43 70% 95%",
    text: "30 80% 20%",
    accent: "30 80% 25%",
    gradient: "from-amber-100/40 to-yellow-200/40",
  },
  mint: {
    bg: "150 40% 93%",
    text: "150 60% 20%",
    accent: "160 84% 39%",
    gradient: "from-emerald-100/40 to-teal-200/40",
  },
  blush: {
    bg: "0 86% 97%",
    text: "350 70% 25%",
    accent: "350 89% 60%",
    gradient: "from-rose-100/40 to-pink-200/40",
  },
  steel: {
    bg: "0 0% 9%",
    text: "0 0% 90%",
    accent: "0 0% 45%",
    gradient: "from-zinc-600/15 to-zinc-700/15",
  },
};

export function CountdownCard({
  id,
  name,
  targetDate,
  theme = "midnight",
  fontFamily = "Inter",
  customBgColor,
  customTextColor,
  customAccentColor,
  onEdit,
  onDelete,
}: CountdownCardProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const target = new Date(targetDate);
      const now = new Date();

      if (isPast(target)) {
        setIsExpired(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = differenceInDays(target, now);
      const hours = differenceInHours(target, now) % 24;
      const minutes = differenceInMinutes(target, now) % 60;
      const seconds = differenceInSeconds(target, now) % 60;

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const themeColors = THEME_PRESETS[theme] || THEME_PRESETS.midnight;
  const bgColor = customBgColor || `hsl(${themeColors.bg})`;
  const textColor = customTextColor || `hsl(${themeColors.text})`;
  const accentColor = customAccentColor || `hsl(${themeColors.accent})`;

  const isApproaching = timeLeft.days === 0 && timeLeft.hours < 24 && !isExpired;

  return (
    <Card
      className="relative overflow-hidden p-8 border-2 transition-all duration-300 hover-elevate w-full"
      style={{
        backgroundColor: bgColor,
        borderColor: accentColor,
        color: textColor,
        fontFamily: fontFamily,
      }}
      data-testid={`card-countdown-${id}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${themeColors.gradient} opacity-30`} />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-8">
          <h2 className="text-2xl font-semibold" data-testid={`text-name-${id}`}>
            {name}
          </h2>
          <div className="flex gap-2 flex-shrink-0">
            {onEdit && (
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onEdit(id)}
                className="opacity-60 hover:opacity-100"
                style={{ color: textColor }}
                data-testid={`button-edit-${id}`}
              >
                <Pencil className="w-4 h-4" />
              </Button>
            )}
            {onDelete && (
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onDelete(id)}
                className="opacity-60 hover:opacity-100"
                style={{ color: textColor }}
                data-testid={`button-delete-${id}`}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>

        {isExpired ? (
          <div className="text-center py-12">
            <p className="text-4xl font-bold" style={{ color: accentColor }}>
              Event Completed! 🎉
            </p>
          </div>
        ) : (
          <div className={`grid grid-cols-2 sm:grid-cols-4 gap-6 justify-items-center ${isApproaching ? "animate-pulse-glow" : ""}`}>
            <TimeUnit value={timeLeft.days} label="DAYS" accentColor={accentColor} />
            <TimeUnit value={timeLeft.hours} label="HOURS" accentColor={accentColor} />
            <TimeUnit value={timeLeft.minutes} label="MIN" accentColor={accentColor} />
            <TimeUnit value={timeLeft.seconds} label="SEC" accentColor={accentColor} />
          </div>
        )}

        <div className="mt-8 text-center opacity-70">
          <p className="text-sm" data-testid={`text-target-date-${id}`}>
            {new Date(targetDate).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>
    </Card>
  );
}

function TimeUnit({ value, label, accentColor }: { value: number; label: string; accentColor: string }) {
  const formatValue = (val: number, label: string) => {
    if (label === "DAYS") {
      if (val >= 100) {
        return String(val);
      } else {
        return String(val).padStart(2, "0");
      }
    } else if (label === "HOURS") {
      return String(val);
    } else {
      return String(val).padStart(2, "0");
    }
  };

  return (
    <div className="text-center w-[90px] flex-shrink-0">
      <div
        className="text-4xl sm:text-5xl font-mono font-bold mb-2 tracking-tight overflow-hidden"
        style={{ color: accentColor }}
        data-testid={`text-${label.toLowerCase()}`}
      >
        {formatValue(value, label)}
      </div>
      <div className="text-xs uppercase tracking-wider opacity-70" data-testid={`label-${label.toLowerCase()}`}>
        {label}
      </div>
    </div>
  );
}
