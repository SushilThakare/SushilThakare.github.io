import { useEffect, useState } from "react";
import { profile } from "../data/profile";

function formatIstTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: profile.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
}

export function useLocalTime() {
  const [time, setTime] = useState(formatIstTime);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(formatIstTime());
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return time;
}
