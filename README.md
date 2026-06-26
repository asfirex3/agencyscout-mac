# 🏆 AgencyScout Mac v2.0

**Premium Desktop App für YouTube Creator Intelligence**

![Version](https://img.shields.io/badge/version-2.0.0-gold)
![Platform](https://img.shields.io/badge/platform-macOS-black)

---

## ✨ Features

### 🎯 8 Premium Pages
1. **Dashboard** - Creator Overview + AI Agent Status
2. **Search** - YouTube Creator Search mit Filters
3. **Templates** - Outreach Templates Management
4. **A/B Report** - Campaign Performance Analytics
5. **Blacklist** - Creator Blacklist Management
6. **Outreach** - Campaign Management
7. **Audit** - System Audit Logs
8. **Settings** - App Configuration

### 🎨 Luxury Design
- Dark Theme (#0A0A0A) + Gold/Champagne (#D4AF37)
- Framer Motion Animationen
- Responsive Mobile + Desktop

### 🤖 AI Integration
- AI Agent Status in Sidebar
- Supabase Cloud Sync Ready
- FastAPI Backend (optional)

---

## 🚀 Installation

### DMG Installer (Empfohlen)
```bash
open src-tauri/target/release/bundle/dmg/AgencyScout_0.1.0_aarch64.dmg
# App in Applications ziehen → Starten!
```

### App direkt
```bash
open src-tauri/target/release/bundle/macos/AgencyScout.app
```

---

## 🛠️ Development

```bash
# Dependencies
pnpm install

# Dev Server (Browser)
pnpm run dev
# → http://localhost:5173

# Tauri Desktop (Hot Reload)
pnpm run tauri:dev

# Build Desktop App
pnpm run tauri:build
# → .app + .dmg in src-tauri/target/release/bundle/
```

---

## 📊 Testing

```bash
# Unit Tests (52)
pnpm run test:run

# E2E Tests (15)
pnpm run test:e2e

# Alle Tests
pnpm run test:all
```

**Results:**
- ✅ TypeScript Build: 0 Errors
- ✅ Unit Tests: 52/52
- ✅ E2E Tests: 15/15
- ✅ Live Tests: 8/8
- ✅ Desktop App: Gebaut ✅

---

## 📁 Tech Stack

**Frontend:** React 19 + TypeScript 6 + Vite 8 + Tailwind CSS v4 + Framer Motion
**Desktop:** Tauri v2.11 (Rust)
**Testing:** Vitest + Playwright
**Backend:** FastAPI (optional) + Supabase (optional)

---

## 📸 Screenshots

| Dashboard | Search | Settings |
|-----------|--------|----------|
| ![Dashboard](test-results/01-dashboard.png) | ![Search](test-results/03-search-interaction.png) | ![Settings](test-results/05-settings-tabs.png) |

---

## 👨‍💻 Author

**Mica E.** | GitHub: [@micae36](https://github.com/micae36)

Built with ❤️ + 🤖 Claude Code + Jarvis

**Version 2.0.0** | **2026-06-24** | **macOS**
