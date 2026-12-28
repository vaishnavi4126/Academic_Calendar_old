"use client";
import { useState } from "react";
import { PERIODS } from "@/lib/data";
import {
  add,
  clashes,
  DAYS,
  group,
  sessions,
  uniq,
  useStore,
  weekday,
} from "@/lib/store";
import { ClassCard } from "./Teaching";
import { Select, Table, Tabs } from "./ui";

export default function Timetable() {
  const { data, today } = useStore();
  const [view, setView] = useState("Rooms");
  const [week, setWeek] = useState(() =>
    add(today, -((weekday(today) + 6) % 7)),
  );
  const [oneDay, setOneDay] = useState("");
  const [school, setSchool] = useState("");
  const [building, setBuilding] = useState("");
  const [room, setRoom] = useState(data.rooms[0]?.code ?? "");

  const all = sessions(data, week, add(week, 5));
  const rooms = data.rooms.filter(
    (r) => (!building || r.building === building) && (!room || r.code === room),
  );
  const list = all.filter(
    (s) =>
      s.status !== "Cancelled" &&
      (!school || s.school === school) &&
      rooms.some((r) => r.code === s.room),
  );
  const week6 = [0, 1, 2, 3, 4, 5].map((i) => add(week, i));
  const days =
    oneDay && week6.includes(oneDay)
      ? [oneDay]
      : week6.filter((d, i) => i < 5 || list.some((s) => s.on === d));
  const shown = list.filter((s) => days.includes(s.on));
  const bad = shown.filter((s) => all.some((o) => clashes(s, o)));
  const booked = new Set(shown.map((s) => s.on + s.at + s.room)).size;
  const capacity = days.length * PERIODS.length * rooms.length;
  const work = (only?: string[]) => (
    <Table
      head={["Faculty", "Periods", "Labs", "Completed"]}
      rows={Object.entries(
        group(
          all.filter(
            (s) => s.status !== "Cancelled" && (!only || only.includes(s.who)),
          ),
          (s) => s.who,
        ),
      ).map(([n, v]) => [
        n,
        v.length,
        v.filter((s) => s.type === "Lab").length,
        v.filter((s) => s.status === "Completed").length,
      ])}
    />
  );

  return (
    <>
      <div className="bar noprint">
        <Tabs
          list={[
            "Rooms",
            "Free slots",
            "Overlaps",
            "Dean workload",
            "Faculty workload",
          ]}
          value={view}
          onPick={setView}
        />
        <span className="right">
          <button
            onClick={() => {
              setWeek(add(week, -7));
              setOneDay("");
            }}
            aria-label="Previous week"
          >
            ‹
          </button>
          <b> Week of {week} </b>
          <button
            onClick={() => {
              setWeek(add(week, 7));
              setOneDay("");
            }}
            aria-label="Next week"
          >
            ›
          </button>
        </span>
      </div>
      <div className="bar noprint">
        <Select
          label="Week view"
          value={oneDay}
          options={week6}
          onPick={setOneDay}
        />
        <Select
          label="All schools"
          value={school}
          options={uniq(data.slots.map((s) => s.school))}
          onPick={setSchool}
        />
        <Select
          label="All buildings"
          value={building}
          options={uniq(data.rooms.map((r) => r.building))}
          onPick={(v) => {
            setBuilding(v);
            setRoom("");
          }}
        />
        <select
          aria-label="Room"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        >
          <option value="">All rooms</option>
          {data.rooms
            .filter((r) => !building || r.building === building)
            .map((r) => (
              <option key={r.code} value={r.code}>
                {r.code} ({r.name})
              </option>
            ))}
        </select>
        <label>
          <input
            type="checkbox"
            checked={!room}
            onChange={(e) =>
              setRoom(e.target.checked ? "" : (data.rooms[0]?.code ?? ""))
            }
          />{" "}
          All rooms
        </label>
      </div>
      <div className="panel bar">
        <progress value={booked} max={capacity || 1} />
        <span>
          <b>{booked}</b> of {capacity} periods booked ·{" "}
          <b className="red">{bad.length}</b> classes clashing
        </span>
        <button className="right noprint" onClick={() => window.print()}>
          Export PDF
        </button>
      </div>
      {view === "Rooms" && (
        <div className="scroll">
          <table className="grid">
            <thead>
              <tr>
                <th>Time</th>
                {days.map((d) => (
                  <th key={d} className={d === today ? "today" : ""}>
                    {DAYS[weekday(d)]}
                    <br />
                    <small>{d.slice(5)}</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERIODS.map((p) => (
                <tr key={p}>
                  <th>{p}</th>
                  {days.map((d) => (
                    <td key={d}>
                      {shown
                        .filter((s) => s.on === d && s.at === p)
                        .map((s) => (
                          <ClassCard
                            key={s.key}
                            s={s}
                            readOnly
                            clash={bad.includes(s)}
                          />
                        ))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {view === "Free slots" && (
        <Table
          head={["Day", "Time", "Free rooms"]}
          rows={days.flatMap((d) =>
            PERIODS.map((p) => [
              `${DAYS[weekday(d)]} ${d}`,
              p,
              rooms
                .filter(
                  (r) =>
                    !all.some(
                      (s) =>
                        s.status !== "Cancelled" &&
                        s.on === d &&
                        s.at === p &&
                        s.room === r.code,
                    ),
                )
                .map((r) => r.code)
                .join(", ") || "None",
            ]),
          )}
        />
      )}
      {view === "Overlaps" && (
        <Table
          head={["Date", "Time", "Room", "Class", "Faculty"]}
          rows={bad.map((s) => [
            s.on,
            s.at,
            s.room,
            `${s.subject}, ${s.program}`,
            s.who,
          ])}
        />
      )}
      {view === "Dean workload" &&
        work(data.users.filter((u) => u.dean).map((u) => u.name))}
      {view === "Faculty workload" && work()}
    </>
  );
}
