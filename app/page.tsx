"use client";
import { useState } from "react";
import Admin from "@/components/admin/Admin";
import Attendance from "@/components/common/Attendance";
import ApprovalsTab from "@/components/hod/ApprovalsTab";
import LiveToday from "@/components/hod/LiveToday";
import Syllabus from "@/components/hod/Syllabus";
import TeacherCalendar from "@/components/teacher/TeacherCalendar";
import Timetable from "@/components/common/Timetable";
import { StoreProvider, useStore } from "@/lib/store";
import type { Role } from "@/lib/types";
import Substitutes from "@/components/hod/Substitutes";

const TABS: Record<Role, string[]> = {
  Admin: ["Attendance", "Timetable", "Events", "Audit", "Exams", "Upload", "Colleges", "Users", "Reports"],
  HOD: ["Live today", "Approvals", "Substitutes", "Syllabus", "Attendance", "Timetable", "Events", "Audit", "Exams"],
  Professor: ["Calendar"],
};

function Dashboard() {
  const { data, user, setUser } = useStore();
  const [picked, setTab] = useState("");
  const tabs = TABS[user.role];
  const tab = tabs.includes(picked) ? picked : tabs[0];
  return <>
    <header>
      <h1>Academic Dashboard</h1>
      <nav>{tabs.map(t => <button key={t} className={t === tab ? "on" : ""} onClick={() => setTab(t)}>{t}</button>)}</nav>
      <select aria-label="View as" value={user.name} onChange={e => setUser(data.users.find(u => u.name === e.target.value)!)}>
        {data.users.map(u => <option key={u.name} value={u.name}>{u.name} ({u.role})</option>)}
      </select>
    </header>
    <main key={user.name}>
      {tab === "Attendance" ? <Attendance /> : tab === "Timetable" ? <Timetable />
        : tab === "Calendar" ? <TeacherCalendar />
        : tab === "Substitutes" ? <Substitutes />
        : tab === "Live today" ? <LiveToday />
        : tab === "Approvals" ? <ApprovalsTab />
        : tab === "Syllabus" ? <Syllabus />
        : <Admin key={tab} tab={tab} />}
    </main>
  </>;
}
export default function Page() {
  return <StoreProvider><Dashboard /></StoreProvider>;
}