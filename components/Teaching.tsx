"use client";
import { useState } from "react";
import { TERM, PERIODS } from "@/lib/data";
import {
  add,
  clashes,
  DAYS,
  group,
  sessions,
  useStore,
  weekday,
} from "@/lib/store";
import type { Change, Data, Rec, Session } from "@/lib/types";
import { Table } from "./ui";

function apply(d: Data, s: Session, c: Change) {
  const r: Rec = (d.records[s.key] ??= { status: "Not marked" });
  if (c.action === "Cancel") r.status = "Cancelled";
  if (c.action === "Move") {
    r.date = c.date;
    r.start = c.start;
  }
  if (c.action === "Sub") r.sub = c.sub;
}

export function ClassCard({
  s,
  readOnly,
  clash,
}: {
  s: Session;
  readOnly?: boolean;
  clash?: boolean;
}) {
  const { data, user, today, update } = useStore();
  const [form, setForm] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const label = `${s.subject}, ${s.program}, ${s.on} ${s.at}`;
  const set = (text: string, patch: Partial<Rec>) =>
    update(`${text}: ${label}`, (d) => {
      d.records[s.key] = {
        ...(d.records[s.key] ?? { status: "Not marked" }),
        ...patch,
      };
    });
  const open = (f: string) => {
    setForm(f);
    setA(f === "Move" ? s.on : "");
    setB(f === "Move" ? s.at : "");
  };
  const sameDay = sessions(data, s.on, s.on);
  const free = data.users
    .filter(
      (u) =>
        u.role === "Professor" &&
        u.name !== s.who &&
        !sameDay.some(
          (o) => o.who === u.name && o.at === s.at && o.status !== "Cancelled",
        ),
    )
    .map((u) => u.name);

  const submit = () => {
    if (form === "Done") {
      const present = Number(a),
        total = Number(b);
      if (a || b)
        if (
          !(
            Number.isInteger(present) &&
            Number.isInteger(total) &&
            total > 0 &&
            present >= 0 &&
            present <= total
          )
        )
          return alert("Check the present and total numbers");
      set("Completed", {
        status: "Completed",
        request: undefined,
        ...(b ? { present, total } : {}),
      });
    } else {
      const c: Change =
        form === "Move"
          ? { action: "Move", date: a, start: b }
          : form === "Sub"
            ? { action: "Sub", sub: a }
            : { action: "Cancel" };
      if (c.action === "Sub" && !c.sub) return alert("Choose a professor");
      if (c.action === "Move") {
        if (
          !a ||
          a < today ||
          a > TERM.to ||
          weekday(a) === 0 ||
          data.items.some((i) => i.kind === "Holiday" && i.date === a)
        )
          return alert("Choose a working day in the term");
        if (
          sessions(data, a, a).some((o) => clashes({ ...s, on: a, at: b }, o))
        )
          return alert("Room, faculty or class is busy then");
      }
      if (user.role === "Professor")
        set(`${c.action} requested`, { request: c });
      else update(`${c.action}: ${label}`, (d) => apply(d, s, c));
    }
    setForm("");
  };

  return (
    <div
      className={`card ${s.type === "Lab" ? "lab" : ""} ${clash ? "clash" : ""} ${s.status.replace(" ", "")}`}
    >
      <b>{s.subject}</b> {s.type === "Lab" && <em>LAB</em>}
      <div className="red">{s.program}</div>
      <div>
        {s.who}
        {s.sub && " (substitute)"}
      </div>
      <small>
        {!readOnly && `${s.on} · ${s.at} · `}Room {s.room}
        <br />● {s.status}
        {s.total ? ` · ${s.present}/${s.total}` : ""}
        {s.request && ` · ${s.request.action} awaiting HOD`}
      </small>
      {!readOnly && s.status !== "Completed" && s.status !== "Cancelled" && (
        <div>
          {s.status === "Not marked" && s.on === today && (
            <button onClick={() => set("Started", { status: "Started" })}>
              ▶ Start
            </button>
          )}
          {s.on <= today && (
            <button onClick={() => open("Done")}>✓ Done</button>
          )}
          {s.status === "Not marked" &&
            ["Cancel", "Move", "Sub"].map((x) => (
              <button key={x} onClick={() => open(x)}>
                {x}
              </button>
            ))}
        </div>
      )}
      {!readOnly &&
        (s.status === "Completed" ||
          (s.status === "Cancelled" && user.role !== "Professor")) && (
          <button
            onClick={() =>
              set("Reopened", {
                status: "Not marked",
                present: undefined,
                total: undefined,
              })
            }
          >
            Reopen
          </button>
        )}
      {form && (
        <div className="form">
          {form === "Done" && (
            <>
              <input
                type="number"
                placeholder="Present"
                value={a}
                onChange={(e) => setA(e.target.value)}
              />
              <input
                type="number"
                placeholder="Total"
                value={b}
                onChange={(e) => setB(e.target.value)}
              />
            </>
          )}
          {form === "Move" && (
            <>
              <input
                type="date"
                aria-label="New date"
                value={a}
                onChange={(e) => setA(e.target.value)}
              />
              <select
                aria-label="New time"
                value={b}
                onChange={(e) => setB(e.target.value)}
              >
                {PERIODS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </>
          )}
          {form === "Sub" && (
            <select
              aria-label="Substitute"
              value={a}
              onChange={(e) => setA(e.target.value)}
            >
              <option value="">Free faculty</option>
              {free.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          )}
          <button className="on" onClick={submit}>
            Confirm {form}
          </button>
          <button onClick={() => setForm("")}>Close</button>
        </div>
      )}
    </div>
  );
}

export default function Teaching({ tab }: { tab: string }) {
  const { data, user, today, update } = useStore();
  const [day, setDay] = useState(today);
  const mine = (l: Session[]) =>
    l.filter(
      (s) =>
        user.role === "Admin" ||
        (user.role === "HOD" ? s.school === user.school : s.who === user.name),
    );
  const term = mine(sessions(data, TERM.from, TERM.to));
  const cards = (l: Session[]) =>
    l.length ? (
      <div className="cols">
        {l.map((s) => (
          <ClassCard key={s.key} s={s} />
        ))}
      </div>
    ) : (
      <p>No classes here.</p>
    );

  if (tab === "Today") {
    const pending = term.filter(
      (s) => s.on < today && s.status === "Not marked",
    );
    return (
      <>
        <h3>Today, {today}</h3>
        {cards(term.filter((s) => s.on === today))}
        {pending.length > 0 && (
          <>
            <h3>Unmarked earlier ({pending.length})</h3>
            {cards(pending)}
          </>
        )}
      </>
    );
  }
  if (tab === "Calendar")
    return (
      <>
        <div className="bar">
          <button onClick={() => setDay(add(day, -1))}>‹</button>
          <input
            type="date"
            aria-label="Date"
            value={day}
            onChange={(e) => e.target.value && setDay(e.target.value)}
          />
          <button onClick={() => setDay(add(day, 1))}>›</button>
          <b>{DAYS[weekday(day)]}</b>
          {data.items
            .filter((i) => i.date === day)
            .map((i) => (
              <em key={i.id}>
                {i.kind}: {i.title}
              </em>
            ))}
        </div>
        {cards(term.filter((s) => s.on === day))}
      </>
    );
  if (tab === "Live today") {
    const l = term.filter((s) => s.on === today);
    return (
      <>
        <div className="panel">
          {["Started", "Completed", "Not marked", "Cancelled"]
            .map(
              (k) =>
                `${l.filter((s) => s.status === k).length} ${k.toLowerCase()}`,
            )
            .join(" · ")}
        </div>
        {cards(l)}
      </>
    );
  }
  if (tab === "Approvals") {
    const l = term.filter((s) => s.request);
    const decide = (s: Session, ok: boolean) =>
      update(
        `${ok ? "Approved" : "Rejected"} ${s.request!.action}: ${s.subject} ${s.on}`,
        (d) => {
          if (ok) apply(d, s, s.request!);
          d.records[s.key].request = undefined;
        },
      );
    const approve = (s: Session) => {
      const c = s.request!,
        next = {
          ...s,
          on: c.date ?? s.on,
          at: c.start ?? s.at,
          who: c.sub ?? s.who,
        };
      if (
        c.action !== "Cancel" &&
        sessions(data, next.on, next.on).some((o) => clashes(next, o))
      )
        return alert("This now clashes. Reject it instead.");
      decide(s, true);
    };
    return (
      <Table
        head={["Class", "Faculty", "Request", "Decision"]}
        rows={l.map((s) => [
          `${s.subject} · ${s.on} ${s.at}`,
          s.who,
          [s.request!.action, s.request!.date, s.request!.start, s.request!.sub]
            .filter(Boolean)
            .join(" "),
          <span key="d">
            <button onClick={() => approve(s)}>Approve</button>
            <button onClick={() => decide(s, false)}>Reject</button>
          </span>,
        ])}
      />
    );
  }
  if (tab === "Substitutes")
    return (
      <>
        <h3>Classes in the next 7 days</h3>
        {cards(term.filter((s) => s.on >= today && s.on <= add(today, 6)))}
      </>
    );
  return (
    <Table
      head={["Subject", "Class", "Completed / planned", "Syllabus"]}
      rows={Object.values(
        group(
          term.filter((s) => s.status !== "Cancelled"),
          (s) => s.subject + s.program,
        ),
      ).map((v) => {
        const done = v.filter((s) => s.status === "Completed").length;
        return [
          v[0].subject,
          v[0].program,
          `${done} / ${v.length}`,
          <span key="p">
            <progress value={done} max={v.length} />{" "}
            {Math.round((100 * done) / v.length)}%
          </span>,
        ];
      })}
    />
  );
}
