# 📅 Interactive Wall Calendar

A polished, interactive wall calendar component built with **Next.js 16**, **React 19**, and **vanilla CSS**. Inspired by physical wall calendars — spiral binding, seasonal hero photography, handwritten notes on ruled paper, and smooth 3D page-flip transitions.

![Hero Photo Mode](public/screenshots/hero-photo.png)

---

## ✨ Features

### 🗓 Calendar Core
- **Month navigation** with 3D page-flip animation (perspective-based `rotateX`)
- **Date range selection** — click start date, click end date, dates in between auto-highlight
- **Cross-month ranges** — selections persist when navigating between months
- **Smart swap logic** — clicking before the start date auto-swaps endpoints
- **Today indicator** with dashed circle highlight
- **Weekend styling** (SAT/SUN in accent color)

### 📝 Notes System
- **Range-aware notes** — select a range (e.g. Apr 8–15), add a note, and it appears when *any* date in that range is clicked
- **Smart filtering**: no selection → all month notes; single date → that date's notes + any range notes covering it; range → all overlapping notes
- **Handwriting font** (Caveat) on ruled notebook paper with red margin line
- **Transparent panel** — notes appear written directly on the ruled surface
- **localStorage persistence** — notes survive page refreshes and browser restarts

### 🎨 Visual Design
- **Physical wall calendar aesthetic** — spiral binding, paper layers, one-sided shadow
- **12 seasonal color themes** — each month gets a unique accent palette (April = purple, March = green, July = orange, etc.)
- **Hero image support** — drop photos into `public/images/` or enjoy the animated gradient fallback
- **Dark / Light mode** with persistent toggle
- **Micro-animations** — date hover effects, note slide-in, badge entrance, hint pulse

### 🌍 Holidays
- **US & India** major holidays with emoji markers and tooltips
- Holi 🎨, Diwali 🪔, Independence Days 🇺🇸🇮🇳, Christmas 🎄, and more

### 📱 Responsive
- **Desktop**: side-by-side notes panel + date grid
- **Mobile**: stacked layout with touch-friendly 44px+ targets

|  Dark Mode  |  Mobile  |
|:-:|:-:|
| ![Dark Mode](public/screenshots/dark-mode.png) | ![Mobile Layout](public/screenshots/mobile.png) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
git clone <repo-url>
cd Calender
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 🖼 Adding Your Own Images

Drop landscape photos (≥1400px wide, ~3:1 aspect ratio) into `public/images/`:

```
public/images/
  january.jpg
  february.jpg
  march.jpg
  april.jpg
  may.jpg
  june.jpg
  july.jpg
  august.jpg
  september.jpg
  october.jpg
  november.jpg
  december.jpg
```

The component automatically detects images and fades them in with a subtle dark overlay for text readability. If an image is missing for a month, it gracefully falls back to animated gradient art.

---

## 🏗 Architecture

```
├── app/
│   ├── globals.css          # Design system (CSS custom properties, fonts)
│   ├── layout.tsx           # Root layout with SEO metadata
│   └── page.tsx             # Mount point
│
├── components/
│   ├── WallCalendar/
│   │   ├── WallCalendar.tsx # Main container — state orchestration
│   │   ├── CalendarHeader.tsx # Spiral binding + navigation
│   │   ├── HeroImage.tsx    # Photo/gradient hero with wave divider
│   │   ├── MonthGrid.tsx    # 7×6 date grid (MON–SUN)
│   │   ├── DateCell.tsx     # Individual date cell (8 visual states)
│   │   ├── NotesPanel.tsx   # Ruled notebook-style notes
│   │   └── *.css            # Co-located component styles
│   └── UI/
│       └── ThemeToggle.tsx  # Dark/light mode switch
│
├── hooks/
│   ├── useCalendar.ts       # Month nav, range selection, grid generation
│   ├── useNotes.ts          # CRUD + localStorage + range-aware filtering
│   └── useTheme.ts          # Dark/light toggle + persistence
│
├── utils/
│   ├── dateUtils.ts         # Date math, formatting, grid builders
│   └── holidays.ts          # US + India holiday data
│
├── constants/
│   └── themes.ts            # 12 seasonal color palettes + image paths
│
└── public/images/            # Your monthly hero photos (optional)
```

---

## 🎯 Technical Decisions

| Decision | Rationale |
|---|---|
| **Vanilla CSS** over Tailwind | Complex 3D animations, `clip-path` waves, ruled-paper backgrounds, and pseudo-element paper layers are more natural in vanilla CSS |
| **CSS Custom Properties** | Theme switching (dark/light + seasonal accents) via runtime variable toggling — zero JS bundle cost |
| **localStorage** for notes | Zero-dependency persistence. No backend needed for a single-user calendar |
| **Caveat font** for notes | Handwriting aesthetic matches the physical calendar metaphor |
| **`useCallback` + `useMemo`** | Prevents unnecessary re-renders in the 42-cell grid on every state change |
| **Image with gradient fallback** | `onLoad`/`onError` handlers ensure graceful degradation — no broken images ever |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| UI | React 19 |
| Styling | Vanilla CSS (Custom Properties) |
| Fonts | Outfit · Inter · Caveat (Google Fonts) |
| Persistence | localStorage |
| Build | Turbopack |

---

## 📄 License

MIT
