# 🌿 Curalog

**Curalog** is a personal health and life management app designed to help you stay on top of your wellbeing, family, and daily routine — all in one place.

## ✨ Features

- **Smart Dashboard** — Personalized greeting based on time of day, family info summary, and upcoming reminders at a glance
- **😄 Mood Tracker** — Log your daily mood with an emoji, visible on both the dashboard and calendar
- **🔔 Reminders** — Set time-based reminders with browser notifications; split into upcoming and past
- **🩺 Health Log** — Journal how you're feeling with mood tags, searchable entries, and AI-powered health insights
- **🤖 AI Health Insights** — Get a warm, personalized summary of your recent health entries powered by Claude AI
- **📅 Calendar** — View and manage appointments with your mood history displayed on each day
- **🌙 Day / Night Mode** — Automatically switches between a bright daytime theme and a dark nighttime theme
- **⚙️ Settings** — Edit your personal info, family details, caretaker, and location anytime

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your machine

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/curalog.git
cd curalog
npm install
npm start
```

The app will open at `http://localhost:3000`.

## 🛠️ Tech Stack

- **React** (Create React App)
- **Claude AI API** (Anthropic) — for AI health insights
- **localStorage** — for persistent data storage
- **Web Notifications API** — for reminder alerts
- **CSS Variables** — for theming and day/night mode

## 📁 Project Structure

```
curalog/
├── public/
├── src/
│   ├── App.js        # Entire app in one clean file
│   └── index.js      # React entry point
├── .gitignore
└── package.json
```

## ⚠️ Notes

- All data is stored locally in the browser (localStorage) — no backend required
- The AI health insight feature uses the Anthropic API
- Notifications require browser permission to work

## 👩‍💻 Author

Made by Prajakta
