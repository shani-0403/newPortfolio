# Shani Chauhan — Full-Stack Portfolio Website

A modern, high-performance developer portfolio built with **React (Vite) + Tailwind CSS + Framer Motion** on the frontend and **Node.js + Express** on the backend.

---

## 🌟 Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4, Framer Motion, Lucide Icons, Plus Jakarta Sans & Inter typography
- **Backend**: Node.js, Express REST API, CORS, Rate Limiting, File-based Contact Form Storage
- **Design System**: Obsidian Dark / Clean Light theme with Glassmorphism, Mouse Spotlight, and Scroll-Reveal animations

---

## 📁 Project Structure

```
portfolio/
├── client/                     # React + Vite Frontend
│   ├── public/
│   │   ├── images/             # Profile & Project Cover Images
│   │   └── favicon.svg         # SVG Favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/         # Navbar, Footer
│   │   │   ├── sections/       # Hero, About, Skills, Projects, Education, Certifications, CodingActivity, Contact
│   │   │   └── ui/             # Button, Card, Badge, Modal, Toast, Icons, SectionHeading
│   │   ├── context/            # ThemeContext (Dark/Light)
│   │   ├── data/               # portfolioData.js (Centralized Personal Data)
│   │   ├── hooks/              # useEffects.js (useScrollReveal, useMouseSpotlight)
│   │   ├── styles/             # index.css (Design System & Theme Tokens)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                     # Node.js Express REST API
│   ├── data/                   # projects.json (Project Data Store)
│   ├── middleware/             # rateLimiter.js (IP Rate Limiting)
│   ├── routes/                 # contact.js, projects.js
│   ├── submissions/            # Contact Form Submissions (Stored JSON)
│   ├── server.js               # Main Server Entry Point
│   ├── package.json
│   └── .env
└── README.md
```

---

## 🚀 Getting Started

### 1. Start Express Backend
```bash
cd server
npm install
npm start
# Server runs on http://localhost:3001
```

### 2. Start React Frontend
```bash
cd client
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

---

## ⚡ API Endpoints

- `POST /api/contact` — Validates and stores contact form submissions (Rate limited)
- `GET /api/projects` — Fetches project list (Supports `?category=arduino` or `?category=web`)
- `GET /api/projects/:id` — Fetches detailed project metadata
- `GET /api/health` — Backend health check
