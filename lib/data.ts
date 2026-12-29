// ADMIN: edit this file to change the starting data.
import type { Data, Rec, Slot } from "./types";

export const TERM = { from: "2026-12-01", to: "2027-04-30" };
export const PERIODS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const s = (id: number, school: string, program: string, subject: string, type: Slot["type"], day: number, start: string, room: string, teacher: string): Slot =>
  ({ id: "s" + id, school, program, subject, type, day, start, room, teacher });

const rooms: Data["rooms"] = [
  { code: "105", name: "Digital Library / Digital Lab", building: "Main" },
  { code: "106", name: "Smart Seminar Hall", building: "Main" },
  { code: "201", name: "Lecture Hall 201", building: "Main" },
  { code: "202", name: "Lecture Hall 202", building: "Main" },
  { code: "301", name: "Humanities Classroom 301", building: "Main" },
  { code: "ENG-101", name: "Engineering Theatre 101", building: "Engineering Block" },
  { code: "ENG-102", name: "Engineering Classroom 102", building: "Engineering Block" },
  { code: "AI-Lab-1", name: "Artificial Intelligence Lab", building: "Engineering Block" },
  { code: "Cloud-Lab-2", name: "Cloud & Distributed Lab", building: "Engineering Block" },
  { code: "IoT-Lab", name: "Embedded & IoT Systems Lab", building: "Engineering Block" },
  { code: "Studio-A", name: "Design Studio A", building: "Design & Media Wing" },
  { code: "Studio-B", name: "Architecture Studio B", building: "Design & Media Wing" },
  { code: "Media-Lab", name: "Film & Production Studio", building: "Design & Media Wing" },
  { code: "Edit-Suite", name: "Post-Production & VFX Lab", building: "Design & Media Wing" },
  { code: "Moot-Court", name: "Moot Court & Advocacy Hall", building: "Management & Law Block" },
  { code: "MBA-Hall-1", name: "Executive Case Room 1", building: "Management & Law Block" },
  { code: "Seminar-1", name: "Interdisciplinary Seminar Room", building: "Management & Law Block" },
  { code: "Auditorium", name: "Central Auditorium", building: "Central Block" },
];

const users: Data["users"] = [
  { name: "Central Admin", role: "Admin", school: "" },

  // Deans / HODs
  { name: "Dr. Meera Iyer", role: "HOD", school: "Engineering", dean: true },
  { name: "Dr. Kavita Rao", role: "HOD", school: "Liberal Arts", dean: true },
  { name: "Ar. Vikram Kulkarni", role: "HOD", school: "Design", dean: true },
  { name: "Prof. Sanjay Deshpande", role: "HOD", school: "Management", dean: true },
  { name: "Dr. Ananya Menon", role: "HOD", school: "Law" },

  // Professors
  { name: "Prof. Nabanita Dey", role: "Professor", school: "Liberal Arts" },
  { name: "Mr. Ashish Gaigol", role: "Professor", school: "Engineering" },
  { name: "Ms. Priya Nair", role: "Professor", school: "Engineering" },
  { name: "Dr. Aarav Deshmukh", role: "Professor", school: "Engineering" },
  { name: "Dr. Rohan Joshi", role: "Professor", school: "Engineering" },
  { name: "Ms. Sneha Patil", role: "Professor", school: "Engineering" },
  { name: "Dr. Siddharth Verma", role: "Professor", school: "Science" },
  { name: "Prof. Aditi Gokhale", role: "Professor", school: "Science" },
  { name: "Dr. Farhan Shaikh", role: "Professor", school: "Liberal Arts" },
  { name: "Ms. Tanvi Bhosale", role: "Professor", school: "Liberal Arts" },
  { name: "Ar. Neha Chatterjee", role: "Professor", school: "Design" },
  { name: "Mr. Kabir Malhotra", role: "Professor", school: "Design" },
  { name: "Ms. Rhea D'Souza", role: "Professor", school: "Film & Media" },
  { name: "Mr. Devendra Kale", role: "Professor", school: "Film & Media" },
  { name: "Dr. Rajeshwari Kulkarni", role: "Professor", school: "Management" },
  { name: "Prof. Nikhil Bhatia", role: "Professor", school: "Management" },
  { name: "Prof. Vikramaditya Rao", role: "Professor", school: "Law" },
  { name: "Ms. Pooja Tendulkar", role: "Professor", school: "Law" },
];

const slots: Slot[] = [
  // Original core slots (s1 - s7)
  s(1, "Liberal Arts", "BA Sem III: Psychology", "Field Project-I", "Lecture", 2, "09:00", "105", "Prof. Nabanita Dey"),
  s(2, "Liberal Arts", "BA Sem III: Economics", "Research Methodology", "Lecture", 4, "09:00", "105", "Prof. Nabanita Dey"),
  s(3, "Engineering", "B.Tech AIDS Sem III Div A", "Advanced Data Structure Lab", "Lab", 2, "11:00", "105", "Mr. Ashish Gaigol"),
  s(4, "Engineering", "B.Tech AIDS Sem III Div B", "Advanced Data Structure Lab", "Lab", 3, "11:00", "105", "Mr. Ashish Gaigol"),
  s(5, "Engineering", "B.Tech CSE Sem V", "Database Systems", "Lecture", 1, "10:00", "201", "Ms. Priya Nair"),
  s(6, "Engineering", "B.Tech CSE Sem V", "Operating Systems", "Lecture", 5, "10:00", "201", "Ms. Priya Nair"),
  s(7, "Engineering", "B.Tech CSE Sem V", "Programming Lab", "Lab", 6, "10:00", "105", "Ms. Priya Nair"),

  // Monday (day = 1)
  s(8, "Engineering", "B.Tech AIDS Sem V", "Machine Learning Foundations", "Lecture", 1, "09:00", "105", "Dr. Aarav Deshmukh"),
  s(9, "Engineering", "B.Tech AIDS Sem V", "Deep Learning Practicum", "Lab", 1, "11:00", "AI-Lab-1", "Dr. Aarav Deshmukh"),
  s(10, "Engineering", "B.Tech CSE Sem VII", "Distributed Systems", "Lecture", 1, "08:00", "ENG-101", "Dr. Rohan Joshi"),
  s(11, "Engineering", "B.Tech CSE Sem VII", "Cloud Native Lab", "Lab", 1, "14:00", "Cloud-Lab-2", "Dr. Rohan Joshi"),
  s(12, "Engineering", "M.Tech CSE Sem I", "Research Ethics & Computing", "Lecture", 1, "12:00", "ENG-102", "Dr. Meera Iyer"),
  s(13, "Engineering", "B.Tech CSE Sem III", "Computer Organization", "Lecture", 1, "15:00", "ENG-101", "Ms. Sneha Patil"),
  s(14, "Liberal Arts", "BA Sem III: Psychology", "Cognitive Psychology", "Lecture", 1, "10:00", "301", "Prof. Nabanita Dey"),
  s(15, "Liberal Arts", "BA Sem V: Sociology", "Urban Sociology", "Lecture", 1, "14:00", "301", "Dr. Farhan Shaikh"),
  s(16, "Design", "B.Des Sem V", "Human-Centered Systems", "Lecture", 1, "09:00", "Studio-A", "Ar. Neha Chatterjee"),
  s(17, "Design", "B.Des Sem III", "Typography & Layout Lab", "Lab", 1, "11:00", "Studio-B", "Mr. Kabir Malhotra"),
  s(18, "Film & Media", "BA Film Sem III", "Cinematography Basics", "Lab", 1, "14:00", "Media-Lab", "Ms. Rhea D'Souza"),
  s(19, "Management", "MBA Sem III", "Business Analytics", "Lecture", 1, "10:00", "MBA-Hall-1", "Dr. Rajeshwari Kulkarni"),
  s(20, "Law", "BBA LLB Sem V", "Corporate Governance", "Lecture", 1, "11:00", "Moot-Court", "Prof. Vikramaditya Rao"),
  s(21, "Science", "B.Sc Data Science Sem III", "Linear Algebra & Matrices", "Lecture", 1, "16:00", "202", "Dr. Siddharth Verma"),

  // Tuesday (day = 2) — includes intentional Room 105 clash at 10:00 & Faculty clash for Dr. Aarav Deshmukh at 14:00
  s(22, "Engineering", "B.Tech CSE Sem VII", "Cloud Native Infrastructure", "Lecture", 2, "10:00", "105", "Ms. Priya Nair"),
  s(23, "Engineering", "B.Tech AIDS Sem V", "Machine Learning Foundations", "Lecture", 2, "10:00", "105", "Dr. Aarav Deshmukh"), // Clash #1 (Room 105)
  s(24, "Engineering", "B.Tech CSE Sem V", "Software Engineering", "Lecture", 2, "08:00", "ENG-101", "Ms. Sneha Patil"),
  s(25, "Engineering", "B.Tech CSE Sem III", "Digital Logic Lab", "Lab", 2, "14:00", "IoT-Lab", "Dr. Aarav Deshmukh"),
  s(26, "Engineering", "M.Tech CSE Sem I", "Advanced Algorithms", "Lecture", 2, "14:00", "ENG-102", "Dr. Aarav Deshmukh"), // Clash #2 (Faculty Dr. Aarav Deshmukh)
  s(27, "Engineering", "B.Tech AIDS Sem III Div B", "Discrete Mathematics", "Lecture", 2, "12:00", "ENG-101", "Dr. Rohan Joshi"),
  s(28, "Liberal Arts", "BA Sem V: Economics", "Macroeconomic Policy", "Lecture", 2, "15:00", "301", "Dr. Kavita Rao"),
  s(29, "Liberal Arts", "BA Sem I: English", "Academic Writing", "Lecture", 2, "11:00", "301", "Ms. Tanvi Bhosale"),
  s(30, "Design", "B.Arch Sem VII", "Urban Design Studio", "Lab", 2, "09:00", "Studio-B", "Ar. Neha Chatterjee"),
  s(31, "Design", "B.Des Sem V", "Interaction Design Lab", "Lab", 2, "14:00", "Studio-A", "Ar. Vikram Kulkarni"),
  s(32, "Film & Media", "BA Film Sem V", "Color Grading & Editing", "Lab", 2, "10:00", "Edit-Suite", "Mr. Devendra Kale"),
  s(33, "Management", "BBA Sem V", "Financial Derivatives", "Lecture", 2, "09:00", "MBA-Hall-1", "Prof. Nikhil Bhatia"),
  s(34, "Law", "BBA LLB Sem III", "Criminal Procedure Code", "Lecture", 2, "11:00", "Moot-Court", "Ms. Pooja Tendulkar"),
  s(35, "Science", "B.Sc Physics Sem V", "Quantum Mechanics I", "Lecture", 2, "16:00", "202", "Prof. Aditi Gokhale"),

  // Wednesday (day = 3) — includes intentional batch clash for B.Tech CSE Sem V at 15:00
  s(36, "Engineering", "M.Tech CSE Sem I", "Research Methodology & Ethics", "Lecture", 3, "09:00", "ENG-101", "Dr. Meera Iyer"),
  s(37, "Engineering", "B.Tech CSE Sem V", "Data Mining & Warehousing", "Lecture", 3, "10:00", "105", "Dr. Aarav Deshmukh"),
  s(38, "Engineering", "B.Tech CSE Sem V", "Computer Networks", "Lecture", 3, "15:00", "201", "Dr. Rohan Joshi"),
  s(39, "Engineering", "B.Tech CSE Sem V", "Network Security", "Lecture", 3, "15:00", "202", "Ms. Sneha Patil"), // Clash #3 (Batch B.Tech CSE Sem V)
  s(40, "Engineering", "B.Tech AIDS Sem V", "NLP & Transformers Lab", "Lab", 3, "13:00", "AI-Lab-1", "Mr. Ashish Gaigol"),
  s(41, "Liberal Arts", "BA Sem III: Economics", "Development Economics", "Lecture", 3, "09:00", "301", "Dr. Kavita Rao"),
  s(42, "Liberal Arts", "BA Sem V: Psychology", "Organizational Behavior", "Lecture", 3, "14:00", "106", "Prof. Nabanita Dey"),
  s(43, "Design", "B.Arch Sem VII", "Sustainable Architecture", "Lecture", 3, "10:00", "Studio-B", "Ar. Neha Chatterjee"),
  s(44, "Design", "B.Des Sem III", "3D Modeling Workshop", "Lab", 3, "14:00", "Studio-A", "Mr. Kabir Malhotra"),
  s(45, "Film & Media", "BA Film Sem III", "Sound Design Studio", "Lab", 3, "11:00", "Media-Lab", "Mr. Devendra Kale"),
  s(46, "Management", "MBA Sem III", "Strategic Operations", "Lecture", 3, "12:00", "MBA-Hall-1", "Prof. Sanjay Deshpande"),
  s(47, "Law", "BBA LLB Sem V", "Constitutional Law II", "Lecture", 3, "16:00", "Moot-Court", "Prof. Vikramaditya Rao"),
  s(48, "Science", "B.Sc Data Science Sem III", "Statistical Inference", "Lecture", 3, "08:00", "202", "Dr. Siddharth Verma"),

  // Thursday (day = 4) — includes intentional Room 105 clash at 10:00
  s(49, "Engineering", "B.Tech CSE Sem VII", "Distributed Systems", "Lecture", 4, "10:00", "105", "Ms. Priya Nair"),
  s(50, "Liberal Arts", "BA Sem V: Sociology", "Indian Society & Culture", "Lecture", 4, "10:00", "105", "Dr. Farhan Shaikh"), // Clash #4 (Room 105)
  s(51, "Engineering", "B.Tech AIDS Sem III Div A", "Data Structures & Algorithms", "Lecture", 4, "11:00", "ENG-101", "Mr. Ashish Gaigol"),
  s(52, "Engineering", "B.Tech CSE Sem III", "Microprocessors Lab", "Lab", 4, "14:00", "IoT-Lab", "Ms. Sneha Patil"),
  s(53, "Engineering", "M.Tech CSE Sem I", "Academic Writing & Publishing", "Lab", 4, "16:00", "AI-Lab-1", "Dr. Meera Iyer"),
  s(54, "Liberal Arts", "BA Sem I: English", "World Literature", "Lecture", 4, "12:00", "301", "Ms. Tanvi Bhosale"),
  s(55, "Design", "B.Des Sem V", "Design Thinking & Ethics", "Lecture", 4, "09:00", "Studio-A", "Ar. Vikram Kulkarni"),
  s(56, "Film & Media", "BA Film Sem V", "Documentary Filmmaking", "Lecture", 4, "14:00", "Media-Lab", "Ms. Rhea D'Souza"),
  s(57, "Management", "MBA Sem I", "Marketing Strategy", "Lecture", 4, "11:00", "MBA-Hall-1", "Dr. Rajeshwari Kulkarni"),
  s(58, "Management", "BBA Sem V", "Corporate Finance", "Lecture", 4, "15:00", "Seminar-1", "Prof. Nikhil Bhatia"),
  s(59, "Law", "BBA LLB Sem VII", "Intellectual Property Law", "Lecture", 4, "09:00", "Moot-Court", "Dr. Ananya Menon"),
  s(60, "Science", "B.Sc Physics Sem V", "Electromagnetism Lab", "Lab", 4, "13:00", "202", "Prof. Aditi Gokhale"),

  // Friday (day = 5) — includes intentional Room 201 clash at 14:00
  s(61, "Engineering", "B.Tech CSE Sem V", "Database Systems Lab", "Lab", 5, "11:00", "Cloud-Lab-2", "Ms. Priya Nair"),
  s(62, "Engineering", "B.Tech AIDS Sem V", "Computer Vision", "Lecture", 5, "09:00", "ENG-101", "Dr. Aarav Deshmukh"),
  s(63, "Engineering", "B.Tech CSE Sem VII", "Compiler Design", "Lecture", 5, "14:00", "201", "Dr. Rohan Joshi"),
  s(64, "Science", "B.Sc Data Science Sem III", "Python for Data Science", "Lecture", 5, "14:00", "201", "Dr. Siddharth Verma"), // Clash #5 (Room 201)
  s(65, "Liberal Arts", "BA Sem III: Psychology", "Social Psychology", "Lecture", 5, "10:00", "301", "Dr. Farhan Shaikh"),
  s(66, "Liberal Arts", "BA Sem III: Economics", "Quantitative Methods", "Lecture", 5, "12:00", "106", "Dr. Kavita Rao"),
  s(67, "Design", "B.Arch Sem VII", "Portfolio & Crit Review", "Lab", 5, "15:00", "Studio-B", "Ar. Neha Chatterjee"),
  s(68, "Film & Media", "BA Film Sem III", "VFX Compositing Lab", "Lab", 5, "11:00", "Edit-Suite", "Mr. Devendra Kale"),
  s(69, "Management", "MBA Sem III", "Supply Chain Modeling", "Lecture", 5, "09:00", "MBA-Hall-1", "Prof. Sanjay Deshpande"),
  s(70, "Law", "BBA LLB Sem III", "Moot Court Practice", "Lab", 5, "10:00", "Moot-Court", "Prof. Vikramaditya Rao"),
  s(71, "Law", "BBA LLB Sem V", "International Trade Law", "Lecture", 5, "16:00", "Seminar-1", "Ms. Pooja Tendulkar"),

  // Saturday (day = 6)
  s(72, "Engineering", "B.Tech AIDS Sem III Div A", "Competitive Coding Lab", "Lab", 6, "09:00", "AI-Lab-1", "Mr. Ashish Gaigol"),
  s(73, "Engineering", "B.Tech CSE Sem VII", "Capstone Project Review", "Lab", 6, "11:00", "Cloud-Lab-2", "Dr. Rohan Joshi"),
  s(74, "Design", "B.Des Sem V", "Open Studio Critique", "Lab", 6, "10:00", "Studio-A", "Mr. Kabir Malhotra"),
  s(75, "Film & Media", "BA Film Sem V", "Screening & Film Critique", "Lecture", 6, "12:00", "Auditorium", "Ms. Rhea D'Souza"),
  s(76, "Management", "MBA Sem I", "Industry Leadership Seminar", "Lecture", 6, "11:00", "MBA-Hall-1", "Prof. Nikhil Bhatia"),
];

const items: Data["items"] = [
  { id: "i1", kind: "Event", date: "2026-12-05", title: "Winter Term Orientation", info: "Auditorium · All first-year batches" },
  { id: "i2", kind: "Event", date: "2026-12-12", title: "Design & Architecture Expo", info: "Design & Media Wing · Open jury" },
  { id: "i3", kind: "Event", date: "2026-12-18", title: "Annual AI & Cloud Hackathon", info: "Engineering Block · 24h sprint" },
  { id: "i4", kind: "Event", date: "2026-12-23", title: "NAAC Accreditation Prep Review", info: "Auditorium · Deans & HODs" },
  { id: "i5", kind: "Holiday", date: "2026-12-25", title: "Christmas Day", info: "University closed" },
  { id: "i6", kind: "Event", date: "2026-12-29", title: "Faculty Research Colloquium", info: "16:00 · Auditorium · All schools" },
  { id: "i7", kind: "Holiday", date: "2027-01-01", title: "New Year's Day", info: "University closed" },
  { id: "i8", kind: "Event", date: "2027-01-14", title: "Makar Sankranti Cultural Meet", info: "Campus Quadrangle · Afternoon" },
  { id: "i9", kind: "Event", date: "2027-01-20", title: "National Moot Court Preliminaries", info: "Moot-Court · School of Law" },
  { id: "i10", kind: "Holiday", date: "2027-01-26", title: "Republic Day", info: "National holiday" },
  { id: "i11", kind: "Exam", date: "2027-02-09", title: "Internal Practical Assessment", info: "Engineering, Design & Media Labs" },
  { id: "i12", kind: "Exam", date: "2027-02-15", title: "Mid Semester Exam", info: "All schools · Morning & Afternoon shifts" },
  { id: "i13", kind: "Exam", date: "2027-02-17", title: "Mid Semester Exam (Day 2)", info: "All schools" },
  { id: "i14", kind: "Event", date: "2027-02-27", title: "Campus Film Festival", info: "Auditorium · School of Film & Media" },
  { id: "i15", kind: "Holiday", date: "2027-03-04", title: "Holi", info: "University closed" },
  { id: "i16", kind: "Event", date: "2027-03-19", title: "Industry Conclave & Placements", info: "Management & Engineering" },
  { id: "i17", kind: "Holiday", date: "2027-04-14", title: "Ambedkar Jayanti", info: "University closed" },
  { id: "i18", kind: "Exam", date: "2027-04-20", title: "End Semester Theory Examinations", info: "All schools · Final evaluation" },
];

const TOPICS = [
  "Unit 1: Core Foundations & Framing",
  "Unit 2: Applied Case Studies",
  "Unit 2: Lab Implementation & Review",
  "Unit 3: System Architecture & Models",
  "Unit 3: Quantitative Problem Solving",
  "Unit 4: Mid-Term Revision & Quiz",
];

function buildRecords(): Record<string, Rec> {
  const rec: Record<string, Rec> = {};
  const holidayDates = new Set(
    items.filter((i) => i.kind === "Holiday").map((i) => i.date),
  );
  const addDay = (d: string, n: number) =>
    new Date(Date.parse(d + "T00:00Z") + n * 864e5).toISOString().slice(0, 10);
  const getWeekday = (d: string) => new Date(d + "T00:00Z").getUTCDay();

  // Populate historical sessions from TERM.from (2026-12-01) through today (2026-12-28)
  for (let day = "2026-12-01"; day <= "2026-12-28"; day = addDay(day, 1)) {
    if (holidayDates.has(day)) continue;
    const wd = getWeekday(day);
    if (wd === 0) continue;

    for (const slot of slots) {
      if (slot.day !== wd) continue;
      const numId = Number(slot.id.slice(1));
      const dayNum = Number(day.slice(8));
      const hash = (numId * 31 + dayNum * 17) % 100;
      const key = `${slot.id}|${day}`;

      if (day < "2026-12-28") {
        // Past working days: mostly Completed, a few Cancelled, a few unmarked
        if (hash < 5) {
          rec[key] = { status: "Cancelled" };
        } else if (hash < 10) {
          rec[key] = { status: "Not marked" };
        } else {
          const total = slot.type === "Lab" ? 30 + (numId % 4) * 5 : 50 + (numId % 5) * 5;
          const absent = hash % 9;
          rec[key] = {
            status: "Completed",
            present: Math.max(0, total - absent),
            total,
            topic: TOPICS[(numId + dayNum) % TOPICS.length],
          };
        }
      } else {
        // Current day (2026-12-28): morning completed, midday started, afternoon unmarked
        if (slot.start <= "10:00") {
          const total = slot.type === "Lab" ? 35 : 60;
          rec[key] = {
            status: "Completed",
            present: total - (numId % 6),
            total,
            topic: TOPICS[numId % TOPICS.length],
          };
        } else if (slot.start <= "13:00") {
          rec[key] = {
            status: "Started",
            topic: TOPICS[(numId + 1) % TOPICS.length],
          };
        }
      }
    }
  }

  // Upcoming HOD approval requests (safe non-holiday Mon-Sat dates in Dec 29 - Jan 05)
  rec["s3|2026-12-29"] = {
    status: "Not marked",
    request: { action: "Move", date: "2026-12-29", start: "16:00" },
  };
  rec["s5|2027-01-04"] = {
    status: "Not marked",
    request: { action: "Sub", sub: "Dr. Rohan Joshi" },
  };
  rec["s14|2027-01-04"] = {
    status: "Not marked",
    request: { action: "Cancel" },
  };
  rec["s36|2026-12-30"] = {
    status: "Not marked",
    request: { action: "Sub", sub: "Dr. Rohan Joshi" },
  };
  rec["s49|2026-12-31"] = {
    status: "Not marked",
    request: { action: "Move", date: "2026-12-31", start: "15:00" },
  };
  rec["s65|2027-01-08"] = {
    status: "Not marked",
    request: { action: "Move", date: "2027-01-08", start: "14:00" },
  };

  // Already-approved rescheduled & substituted records for realism
  rec["s42|2026-12-30"] = {
    status: "Not marked",
    sub: "Dr. Farhan Shaikh",
  };
  rec["s16|2026-12-28"] = {
    status: "Not marked",
    date: "2026-12-29",
    start: "17:00",
  };

  return rec;
}

const audit: Data["audit"] = [
  { time: "28/12/2026, 10:12:00", by: "Ms. Priya Nair", text: "Completed: Database Systems, B.Tech CSE Sem V, 2026-12-28 10:00" },
  { time: "28/12/2026, 09:48:00", by: "Dr. Aarav Deshmukh", text: "Completed: Machine Learning Foundations, B.Tech AIDS Sem V, 2026-12-28 09:00" },
  { time: "28/12/2026, 09:15:00", by: "Prof. Nabanita Dey", text: "Completed: Cognitive Psychology, BA Sem III: Psychology, 2026-12-28 10:00" },
  { time: "28/12/2026, 08:30:00", by: "Dr. Rohan Joshi", text: "Completed: Distributed Systems, B.Tech CSE Sem VII, 2026-12-28 08:00" },
  { time: "27/12/2026, 18:20:00", by: "Mr. Ashish Gaigol", text: "Move requested: Advanced Data Structure Lab, B.Tech AIDS Sem III Div A, 2026-12-29 11:00" },
  { time: "27/12/2026, 16:45:00", by: "Ms. Priya Nair", text: "Move requested: Distributed Systems, B.Tech CSE Sem VII, 2026-12-31 10:00" },
  { time: "27/12/2026, 15:10:00", by: "Dr. Meera Iyer", text: "Sub requested: Research Methodology & Ethics, M.Tech CSE Sem I, 2026-12-30 09:00" },
  { time: "26/12/2026, 17:05:00", by: "Prof. Nabanita Dey", text: "Cancel requested: Cognitive Psychology, BA Sem III: Psychology, 2027-01-04 10:00" },
  { time: "26/12/2026, 13:30:00", by: "Dr. Kavita Rao", text: "Approved Sub: Organizational Behavior 2026-12-30" },
  { time: "24/12/2026, 16:00:00", by: "Ar. Vikram Kulkarni", text: "Approved Move: Human-Centered Systems 2026-12-28" },
  { time: "23/12/2026, 11:40:00", by: "Central Admin", text: "Added Event: NAAC Accreditation Prep Review" },
  { time: "20/12/2026, 10:15:00", by: "Central Admin", text: "Added Exam: End Semester Theory Examinations" },
  { time: "18/12/2026, 09:00:00", by: "Dr. Meera Iyer", text: "Added Event: Annual AI & Cloud Hackathon" },
  { time: "01/12/2026, 08:00:00", by: "Central Admin", text: "Published 76 weekly classes across 7 schools and 18 rooms" },
];

export const seed: Data = {
  rooms,
  users,
  slots,
  items,
  records: buildRecords(),
  audit,
};