// ADMIN: edit this file to change the starting data.
import type { Data, Slot } from "./types";

export const TERM = { from: "2026-12-01", to: "2027-04-30" };
export const PERIODS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const s = (id: number, school: string, program: string, subject: string, type: Slot["type"], day: number, start: string, room: string, teacher: string): Slot =>
  ({ id: "s" + id, school, program, subject, type, day, start, room, teacher });

export const seed: Data = {
  rooms: [
    { code: "105", name: "Digital Library / Digital Lab", building: "Main" },
    { code: "201", name: "Classroom", building: "Main" },
  ],
  users: [
    { name: "Central Admin", role: "Admin", school: "" },
    { name: "Dr. Meera Iyer", role: "HOD", school: "Engineering", dean: true },
    { name: "Prof. Nabanita Dey", role: "Professor", school: "Liberal Arts" },
    { name: "Mr. Ashish Gaigol", role: "Professor", school: "Engineering" },
    { name: "Ms. Priya Nair", role: "Professor", school: "Engineering" },
  ],
  slots: [
    s(1, "Liberal Arts", "BA Sem III: Psychology", "Field Project-I", "Lecture", 2, "09:00", "105", "Prof. Nabanita Dey"),
    s(2, "Liberal Arts", "BA Sem III: Economics", "Research Methodology", "Lecture", 4, "09:00", "105", "Prof. Nabanita Dey"),
    s(3, "Engineering", "B.Tech AIDS Sem III Div A", "Advanced Data Structure Lab", "Lab", 2, "11:00", "105", "Mr. Ashish Gaigol"),
    s(4, "Engineering", "B.Tech AIDS Sem III Div B", "Advanced Data Structure Lab", "Lab", 3, "11:00", "105", "Mr. Ashish Gaigol"),
    s(5, "Engineering", "B.Tech CSE Sem V", "Database Systems", "Lecture", 1, "10:00", "201", "Ms. Priya Nair"),
    s(6, "Engineering", "B.Tech CSE Sem V", "Operating Systems", "Lecture", 5, "10:00", "201", "Ms. Priya Nair"),
    s(7, "Engineering", "B.Tech CSE Sem V", "Programming Lab", "Lab", 6, "10:00", "105", "Ms. Priya Nair"),
  ],
  items: [
    { id: "i1", kind: "Holiday", date: "2027-01-26", title: "Republic Day", info: "" },
    { id: "i2", kind: "Exam", date: "2027-02-15", title: "Mid semester exam", info: "All schools" },
  ],
  records: {},
  audit: [],
};