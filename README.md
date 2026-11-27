# FocusFlow — AI Study Sprint & Weak-Topic Mastery App

> **Scaler School of Technology — Young Innovators Internship Challenge 9 (#YIIC9) Submission**  
> Built by **Yatharth Singh**  
> 🔗 **Live Demo:** [https://focusflow-yiic9.vercel.app](https://focusflow-yiic9.vercel.app)  
> 📦 **GitHub Repository:** [https://github.com/YatharthSingh7/focusflow-yiic9](https://github.com/YatharthSingh7/focusflow-yiic9)

---

## ⚡ Problem & Solution

### The Problem
Students preparing for Class 12 boards and competitive engineering entrance exams (JEE Advanced, University CS finals) encounter immense syllabus overwhelm. They waste critical revision hours debating what to study next, rely on passive textbook re-reading that creates illusions of competence, and lose track of decaying weak topics across **Physics**, **Mathematics**, and **Computer Science**.

### The Solution: FocusFlow
**FocusFlow** transforms daily study routines into an ultra-focused, evidence-based mastery loop:
1. **Curated Daily Priority Queue:** Eliminates decision fatigue with an AI-ordered queue of daily study targets.
2. **25-Minute Pomodoro Focus Sprints:** Paired with tactile timer controls and a `0:03 Demo` fast-forward mode for rapid evaluation.
3. **Instant Active Recall Checks:** Immediately reinforces memory consolidation after each sprint with subject-specific conceptual multiple-choice questions and instant explanations.
4. **Live Syllabus Readiness Tracker:** Visualizes retention, weak areas (<70% confidence), and subject-level readiness in real time.

---

## 📱 Core Screens Overview

### Screen 1 — "Today's Sprint" (AI Priority Queue)
* **Mobile-First App Shell:** Centered 430px iPhone frame on desktop with deep `slate-950` ambient background and glowing grid; full-bleed layout on mobile devices.
* **Sticky Header:** Displays live exam countdown (`18d Left`) and retention streak (`🔥 5d Streak`).
* **Daily Sprint Goal Hero Card:** Real-time completion counter (e.g. `1 / 3 Sprints Done`) with an animated emerald gradient progress bar.
* **⚡ Sort Weakest First:** Reorders the priority queue dynamically from lowest to highest mastery percentage.
* **+ Add Topic Drawer:** Collapsible creation form with instant JEE/CS presets and automatic conceptual recall question generation.
* **Topic Cards:** Realistic pre-loaded syllabus cards across Computer Science (*Dynamic Programming Basics*), Physics (*Electrostatics & Gauss's Law*), and Mathematics (*Definite Integration Properties*).

### Screen 2 — "Focus & Active Recall" (Interactive Sprint Workspace)
* **Tactile Pomodoro Focus Timer:** Monospace `25:00` display with a circular SVG countdown ring, pause/resume, and reset controls.
* **⏩ Demo 0:03 Fast-Forward:** Allows judges and evaluators to trigger interval completion in 3 seconds.
* **Active Recall Section:** 2 conceptual questions per topic with instant emerald (correct) and rose (incorrect) feedback plus expandable concept explanation cards.
* **Confidence Level-Up:** Answering all questions reveals `✓ Mastered (+25%)` and `↻ Needs Review (+8%)` actions that persist to `localStorage` and auto-navigate to analytics.

### Screen 3 — "Mastery Tracker" (Live Analytics & Weak-Topic Radar)
* **Syllabus Readiness Score Gauge:** Real-time animated circular SVG gauge calculating average mastery across all topics.
* **Summary Metrics:** Total sprints logged, active weak-topic count (<70%), and consecutive streak days.
* **Subject-Wise Syllabus Health:** Independent progress bars for Computer Science, Physics, and Mathematics with smooth gradient fills.
* **Weak Topics to Revisit:** Filtered queue of high-yield weak areas with direct `Practice →` deep-links straight back into Screen 2.
* **Reset Demo Data:** One-click rollback to restore original baseline sample cards anytime.

---

## 🛠️ Tech Stack & Architecture

* **Frontend Framework:** [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
* **Styling System:** [Tailwind CSS v4](https://tailwindcss.com/)
* **Aesthetic Standard:** Linear & Vercel dark obsidian design system (`slate-950` / `slate-900` / `slate-800`, indigo & violet accents, emerald success indicators).
* **Zero Missing Icon Errors:** 100% handcrafted inline SVGs.
* **Web Audio API:** Native browser synthesized acoustic chimes for button clicks, correct/incorrect recall responses, and timer completions (zero external MP3 assets needed).
* **Data Persistence:** Robust `localStorage` state management with automatic hydration and error fallbacks.
* **Deployment:** [Vercel](https://vercel.com/) with automated CI/CD pipeline.

---

## 🚀 Local Setup & Installation

Clone the repository and launch the local development environment:

```bash
# 1. Clone the repository
git clone https://github.com/YatharthSingh7/focusflow-yiic9.git

# 2. Navigate to the project directory
cd focusflow-yiic9

# 3. Install dependencies
npm install

# 4. Start the Vite development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

To create a production build:

```bash
npm run build
npm run preview
```

---

## 🔒 Security & Code Audit

* **API Keys & Secrets:** 100% clean audit — zero external API keys, secrets, or tokens exist in source code or commits.
* **Protected Files:** `.gitignore` configured to prevent `.env`, `.env.local`, `.vercel`, `node_modules`, and build artifacts from ever being tracked.

---

## 👨‍💻 Author & Submission

* **Student:** Yatharth Singh
* **Program:** Scaler School of Technology
* **Event:** Young Innovators Internship Challenge 9 (#YIIC9)
* **Live Deployment:** [https://focusflow-yiic9.vercel.app](https://focusflow-yiic9.vercel.app)
