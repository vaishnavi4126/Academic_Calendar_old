"use client";
import { useState } from "react";
import { PERIODS } from "@/lib/data";
import { add, DAYS, sessions, uniq, useStore, weekday } from "@/lib/store";
import type { Rec, Session } from "@/lib/types";
import "../shared/TeacherCalendar.css";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
// "B.Tech AIDS Sem V Div A" -> 3rd Year, Division A
const yearOf = (p: string) => YEARS[Math.floor(ROMAN.indexOf(p.match(/Sem ([IVX]+)/)?.[1] ?? "") / 2)];
const divOf = (p: string) => p.match(/Div ([A-Z])/)?.[1];

export default function Substitutes() {
  const { data, user, today, update } = useStore();
  const [date, setDate] = useState(weekday(today) === 0 ? add(today, 1) : today);
  const [year, setYear] = useState("");
  const [div, setDiv] = useState("");

  // Monday to Saturday of this week (next week if today is Sunday)
  const monday = add(today, weekday(today) === 0 ? 1 : 1 - weekday(today));
  const dates = [0, 1, 2, 3, 4, 5].map((i) => add(monday, i));
  const day = sessions(data, date, date);
  const list = day.filter((s) => s.school === user.school && (!year || yearOf(s.program) === year) && (!div || divOf(s.program) === div));
  const divisions = uniq(data.slots.filter((s) => s.school === user.school).map((s) => divOf(s.program) ?? "")).filter(Boolean);

  const save = (s: Session, text: string, change: Partial<Rec>) =>
    update(`${text}: ${s.subject}, ${s.on} ${s.at}`, (d) => {
      d.records[s.key] = { ...(d.records[s.key] ?? { status: "Not marked" }), ...change };
    });
  const free = (s: Session) =>
    data.users.filter((u) => u.role === "Professor" && u.name !== s.who && !day.some((o) => o.at === s.at && o.who === u.name && o.status !== "Cancelled"));

  const card = (s: Session) => {
    const asked = s.request?.action === "Sub" ? s.request.sub : undefined;
    return (
      <article key={s.key} className={`tc-card ${s.type === "Lab" ? "lab" : ""}`}>
        <div className="tc-head-row"><b className="tc-type">{s.type}</b><time>{s.at}</time></div>
        <h4>{s.subject}</h4>
        <p>{s.program}</p>
        <p>📍 Room {s.room}</p>
        <p>👤 {s.who}{s.sub && ` (for ${s.teacher})`}</p>
        <div className="tc-foot">
          <span className={`tc-status ${s.status.replace(" ", "")}`}>{s.sub ? "Substituted" : s.status}</span>
          {s.status === "Not marked" && s.on >= today && (
            <div className="tc-acts">
              {asked ? (
                <>
                  <p>Requested: {asked}</p>
                  <button className="ok" onClick={() => {
                    if (!free(s).some((u) => u.name === asked)) return alert("That teacher is now busy. Reject the request.");
                    save(s, "Substitute approved", { sub: asked, request: undefined });
                  }}>Approve</button>
                  <button onClick={() => save(s, "Substitute rejected", { request: undefined })}>Reject</button>
                </>
              ) : (
                <select aria-label={`Substitute for ${s.subject}`} value="" onChange={(e) => save(s, `Substitute ${e.target.value}`, { sub: e.target.value })}>
                  <option value="" disabled>Assign substitute…</option>
                  {free(s).map((u) => <option key={u.name}>{u.name}</option>)}
                </select>
              )}
              {s.sub && <button onClick={() => save(s, "Substitute removed", { sub: undefined })}>Remove</button>}
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="tc">
      <div className="tc-top">
        <div>
          <h2>Substitutes</h2>
          <p>{DAYS[weekday(date)]}, {date}</p>
        </div>
        <div className="tc-box">
          <select aria-label="Year" value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">All years</option>
            {YEARS.map((y) => <option key={y}>{y}</option>)}
          </select>
          <select aria-label="Division" value={div} onChange={(e) => setDiv(e.target.value)}>
            <option value="">All divisions</option>
            {divisions.map((d) => <option key={d} value={d}>Division {d}</option>)}
          </select>
        </div>
      </div>

      <div className="tc-box tc-row">
        <span>{list.length} classes · {list.filter((s) => s.sub).length} substituted · {list.filter((s) => s.request?.action === "Sub").length} requests pending</span>
        <span className="tc-grow" />
        {["Lecture", "Lab", "Event", "Exam"].map((k) => <span key={k} className={`tc-key ${k}`}>{k}</span>)}
        <button className="tc-export" onClick={() => window.print()}>🖨 Export PDF / Print</button>
      </div>

      <div className="tc-row">
        {dates.map((d) => <button key={d} className={d === date ? "on" : ""} onClick={() => setDate(d)}>{DAYS[weekday(d)]} {new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}</button>)}
      </div>

      <div className="tc-box tc-scroll">
        <div className="tc-grid" style={{ gridTemplateColumns: "100px minmax(240px, 1fr)" }}>
          <div className="tc-head">Period</div>
          <div className={date === today ? "tc-head tc-now" : "tc-head"}>
            {DAYS[weekday(date)]} {date === today && <small>Today</small>}
            {data.items.filter((i) => i.date === date).map((i) => <span key={i.id} className="tc-tag">{i.kind}: {i.title}</span>)}
          </div>
          {PERIODS.map((p, i) => {
            const here = list.filter((s) => s.at.slice(0, 2) === p.slice(0, 2));
            return [
              <div key={p} className="tc-period"><b>Period {i + 1}</b><small>{p}</small></div>,
              <div key={p + date} className={date === today ? "tc-cell tc-now" : "tc-cell"}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 290px))", gap: 8 }}>{here.map(card)}</div>
              </div>,
            ];
          })}
        </div>
      </div>
    </div>
  );
}
