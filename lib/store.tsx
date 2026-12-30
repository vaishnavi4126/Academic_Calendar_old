"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { seed, TERM } from "./data";
import type { Data, Session, User } from "./types";

export const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
export const add = (d: string, n: number) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
export const weekday = (d: string) => new Date(d + "T00:00Z").getUTCDay();
export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const uniq = (a: string[]) => [...new Set(a)].sort();
export const group = <T,>(a: T[], key: (x: T) => string) => a.reduce<Record<string, T[]>>((m, x) => ((m[key(x)] ??= []).push(x), m), {});

export function sessions(d: Data, from: string, to: string): Session[] {
  const out: Session[] = [];
  const holiday = new Set(d.items.filter(i => i.kind === "Holiday").map(i => i.date));
  const make = (slotId: string, on: string) => {
    const slot = d.slots.find(x => x.id === slotId);
    if (!slot) return;
    const key = `${slotId}|${on}`, r = d.records[key] ?? { status: "Not marked" as const };
    const date = r.date ?? on;
    if (date < from || date > to || holiday.has(date)) return;
    out.push({ ...slot, ...r, key, on: date, at: r.start ?? slot.start, who: r.sub ?? slot.teacher });
  };
  for (let day = from < TERM.from ? TERM.from : from; day <= to && day <= TERM.to; day = add(day, 1))
    d.slots.filter(x => x.day === weekday(day) && !d.records[`${x.id}|${day}`]?.date).forEach(x => make(x.id, day));
  Object.entries(d.records).filter(([, r]) => r.date).forEach(([k]) => make(...(k.split("|") as [string, string])));
  return out.sort((a, b) => (a.on + a.at).localeCompare(b.on + b.at));
}
export const clashes = (a: Session, b: Session) =>
  a.key !== b.key && a.on === b.on && a.at === b.at && a.status !== "Cancelled" && b.status !== "Cancelled" &&
  (a.room === b.room || a.who === b.who || (a.school === b.school && a.program === b.program));

type Ctx = { data: Data; user: User; today: string; setUser: (u: User) => void; update: (text: string, fn: (d: Data) => void) => void; reset: () => void };
const Store = createContext<Ctx | null>(null);
export const useStore = () => useContext(Store)!;
const KEY = "academic-dashboard-v1";

/** Deterministic FNV-1a hash of the seed so stale localStorage resets when lib/data.ts changes. */
function hashSeed(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

const SEED_VERSION = hashSeed(JSON.stringify(seed));

function loadStoredData(): Data {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed?.version === SEED_VERSION && parsed.data && Array.isArray(parsed.data.slots)) {
      return parsed.data;
    }
  } catch {
    // Ignore malformed cache and fall back to fresh seed
  }
  return seed;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Data | null>(null);
  const [user, setUser] = useState<User>(seed.users[0]);
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) setData(loadStoredData());
    });
    return () => {
      cancelled = true;
    };
  }, []);
  useEffect(() => {
    if (data) localStorage.setItem(KEY, JSON.stringify({ version: SEED_VERSION, data }));
  }, [data]);
  if (!data) return <p>Loading…</p>;
  const update: Ctx["update"] = (text, fn) => setData(old => {
    const next: Data = structuredClone(old!);
    fn(next);
    next.audit.unshift({ time: new Date().toLocaleString(), by: user.name, text });
    return next;
  });
  return <Store.Provider value={{ data, user, setUser, update, today: iso(new Date()), reset: () => setData(seed) }}>{children}</Store.Provider>;
}