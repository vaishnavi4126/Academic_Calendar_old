"use client";
import { useState } from "react";
import {
  add,
  DAYS,
  group,
  sessions,
  uniq,
  useStore,
  weekday,
} from "@/lib/store";
import type { Session } from "@/lib/types";
import { Select, Table, Tabs } from "./ui";

const pct = (l: Session[]) =>
  Math.round(
    (100 * l.reduce((n, s) => n + s.present!, 0)) /
      l.reduce((n, s) => n + s.total!, 0),
  );

function Chart({
  title,
  list,
  by,
  count,
}: {
  title: string;
  list: Session[];
  by: (s: Session) => string;
  count?: boolean;
}) {
  const rows = Object.entries(group(list, by)).sort();
  const max = Math.max(1, ...rows.map((r) => r[1].length));
  return (
    <div className="panel">
      <h3>{title}</h3>
      {rows.length === 0 && <p>No attendance recorded in this range.</p>}
      {rows.map(([k, v]) => (
        <div className="chart" key={k}>
          <span>{k}</span>
          <span>
            <i
              style={{ width: `${count ? (100 * v.length) / max : pct(v)}%` }}
            />
          </span>
          <span>{count ? v.length : pct(v) + "%"}</span>
        </div>
      ))}
    </div>
  );
}

export default function Attendance() {
  const { data, today } = useStore();
  const [range, setRange] = useState("Latest day");
  const [custom, setCustom] = useState({ from: today, to: today });
  const [school, setSchool] = useState("");
  const all = sessions(data, add(today, -365), today).filter(
    (s) => s.total && (!school || s.school === school),
  );
  const last = all.at(-1)?.on ?? today;
  const [from, to] =
    range === "Latest day"
      ? [last, last]
      : range === "Today"
        ? [today, today]
        : range === "Custom"
          ? [custom.from, custom.to]
          : [add(today, range === "7 days" ? -6 : -29), today];
  const list = all.filter((s) => s.on >= from && s.on <= to);
  return (
    <>
      <div className="bar">
        <Tabs
          list={["Latest day", "Today", "7 days", "30 days", "Custom"]}
          value={range}
          onPick={setRange}
        />
        {range === "Custom" &&
          (["from", "to"] as const).map((k) => (
            <input
              key={k}
              type="date"
              aria-label={k}
              value={custom[k]}
              onChange={(e) => setCustom({ ...custom, [k]: e.target.value })}
            />
          ))}
        <Select
          label="All schools"
          value={school}
          options={uniq(data.slots.map((s) => s.school))}
          onPick={setSchool}
        />
      </div>
      <div className="panel">
        <h2>{list.length ? `${pct(list)}% present` : "No data"}</h2>
        {list.reduce((n, s) => n + s.total!, 0)} student places · {list.length}{" "}
        classes reported
      </div>
      <Table
        head={["School", "Present", "Classes filed"]}
        rows={Object.entries(group(list, (s) => s.school)).map(([k, v]) => [
          k,
          pct(v) + "%",
          v.length,
        ])}
      />
      <div className="cols">
        <Chart title="Daily attendance" list={list} by={(s) => s.on} />
        <Chart
          title="Classes reporting each day"
          list={list}
          by={(s) => s.on}
          count
        />
        <Chart title="By school" list={list} by={(s) => s.school} />
        <Chart title="By lecture hour" list={list} by={(s) => s.at} />
        <Chart title="By weekday" list={list} by={(s) => DAYS[weekday(s.on)]} />
      </div>
    </>
  );
}
