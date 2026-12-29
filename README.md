<h1 align="center">🎓 Interactive Academic Calendar</h1>

<p align="center"><b>Timetables, classes and attendance in one dashboard.</b></p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white">
  <img alt="Status: in development" src="https://img.shields.io/badge/status-in%20development-orange">
</p>

<p align="center">
  <a href="#-preview">Preview</a> · <a href="#-features">Features</a> · <a href="#-screens">Screens</a> ·
  <a href="#-how-it-works">How it works</a> · <a href="#-getting-started">Getting started</a> · <a href="#-team">Team</a>
</p>

## 🎬 Preview

<p align="center"><img src="screenshots/preview.gif" alt="Slideshow of the dashboard screens" width="90%"></p>

## ❓ What is it?

Keeping track of who is teaching what, where and when is hard across many classes. This dashboard shows each role what it needs, flags clashes and lets staff update class status.

## ✨ Features

| | Feature | What you can do |
|---|---|---|
| 📅 | Timetable | Switch between week, day, month and lab views |
| ✅ | Class actions | Start, Done, Cancel, Move and Sub |
| ⚠️ | Clash markers | Spot overlapping classes |
| 🟢 | Live today | See started, completed, not marked and cancelled counts |
| 📊 | Attendance | Filter by date range and school |
| 🖨️ | Export | PDF / print |

## 🖼️ Screens

Click a title to open it.

<details open>
<summary><b>📅 Week view</b></summary><br>
<img src="screenshots/week.png" alt="Week timetable">
</details>

<details>
<summary><b>🗓️ Day view</b></summary><br>
<img src="screenshots/day.png" alt="Day timetable">
</details>

<details>
<summary><b>📆 Month view</b></summary><br>
<img src="screenshots/month.png" alt="Month timetable">
</details>

<details>
<summary><b>🟢 Live today (HOD)</b></summary><br>
<img src="screenshots/live-today.png" alt="Live classes today">
</details>

<details>
<summary><b>📊 Attendance (Admin)</b></summary><br>
<img src="screenshots/attendance.png" alt="Attendance dashboard">
</details>

## 🕹️ How it works

```mermaid
flowchart LR
  A[Select a user] --> B{Role}
  B -->|Admin| C[Attendance, Users, Reports]
  B -->|HOD| D[Live today, Approvals, Substitutes]
  B -->|Professor| E[My timetable]
  E --> F[Start / Done / Cancel / Move / Sub]
```

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js |
| UI | React |
| Language | TypeScript |

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## 🗺️ Roadmap

- [ ] Show class actions only when a class is clicked
- [ ] Popups for Move and Substitute requests
- [ ] Compact week, day and month views
- [ ] One colour theme across the app

## 👥 Team

Yash · Sahil · Rajnandeeni · Vaishnavi

## 🔗 Links

- [Notion project page](https://app.notion.com/p/78d15cd8451a829a9644014b831b8a72)
- [Timetable UI task](https://app.notion.com/p/44415cd8451a81cc9a71fa0072e9557e)
