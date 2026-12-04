import { useEffect, useState } from "react";
import "./Countdown.css";

const RELEASE_DATE = new Date("2027-10-31T19:00:00");

function remaining(now: number) {
  const diff = Math.max(0, RELEASE_DATE.getTime() - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

export function Countdown() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const left = remaining(now);
  const units = [
    { label: "Days", value: String(left.days).padStart(3, "0") },
    { label: "Hours", value: String(left.hours).padStart(2, "0") },
    { label: "Minutes", value: String(left.minutes).padStart(2, "0") },
    { label: "Seconds", value: String(left.seconds).padStart(2, "0") },
  ];

  return (
    <div className="countdown" role="timer" aria-label={`${left.days} days until release`}>
      <p className="countdown-head">Nightfall arrives 31 October 2027</p>
      <div className="countdown-units">
        {units.map((u, i) => (
          <div key={u.label} className="countdown-unit">
            <strong key={u.value} className={i === 3 ? "tick" : ""}>
              {u.value}
            </strong>
            <span>{u.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
