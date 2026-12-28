"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Copenhagen", hour: "2-digit", minute: "2-digit" });

/** The time in Denmark. Pages are prerendered, so the time only appears in the browser. */
export default function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(format.format());
    tick();
    const timer = window.setInterval(tick, 5000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <p className="clock">
      Denmark{time && <>, <time>{time}</time></>}
    </p>
  );
}
