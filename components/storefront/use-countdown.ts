"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");

export type CountdownParts = { d: string; h: string; m: string; s: string; done: boolean };

const ZERO: CountdownParts = { d: "00", h: "00", m: "00", s: "00", done: false };

function parts(endsAt: number): CountdownParts {
  const x = Math.max(0, endsAt - Date.now());
  return {
    d: pad(Math.floor(x / 86_400_000)),
    h: pad(Math.floor(x / 3_600_000) % 24),
    m: pad(Math.floor(x / 60_000) % 60),
    s: pad(Math.floor(x / 1000) % 60),
    done: x === 0,
  };
}

/** Live countdown to an ISO timestamp. Renders zeros on the server to avoid a hydration mismatch. */
export function useCountdown(endsAtIso: string): CountdownParts {
  const [value, setValue] = useState<CountdownParts>(ZERO);
  useEffect(() => {
    const endsAt = new Date(endsAtIso).getTime();
    const tick = () => setValue(parts(endsAt));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAtIso]);
  return value;
}
