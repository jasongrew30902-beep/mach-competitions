import { useState, useEffect } from "react";

interface CountdownTimerProps {
  targetDate: Date;
  compact?: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownTimer({ targetDate, compact = false }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  function calculateTimeLeft(): TimeLeft {
    const difference = targetDate.getTime() - new Date().getTime();
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (compact) {
    return (
      <div className="flex items-center gap-1 text-xs">
        <span className="text-foreground font-semibold">{timeLeft.days}d</span>
        <span className="text-foreground font-semibold">{timeLeft.hours}h</span>
        <span className="text-foreground font-semibold">{timeLeft.minutes}m</span>
        <span className="text-accent font-semibold animate-countdown">{timeLeft.seconds}s</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {[
        { value: timeLeft.days, label: "DAYS" },
        { value: timeLeft.hours, label: "HRS" },
        { value: timeLeft.minutes, label: "MINS" },
        { value: timeLeft.seconds, label: "SECS" },
      ].map((item, idx) => (
        <div key={item.label} className="flex items-center gap-2">
          <div className="text-center">
            <span className="font-display text-2xl md:text-3xl text-foreground">
              {item.value.toString().padStart(2, "0")}
            </span>
            <p className="text-[10px] text-muted-foreground">{item.label}</p>
          </div>
          {idx < 3 && <span className="text-muted-foreground text-xl">:</span>}
        </div>
      ))}
    </div>
  );
}
