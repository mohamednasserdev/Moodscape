# 🌌 Moodscape

> **A Living Interface That Reacts to Human Emotion**

Moodscape is an immersive, emotion-driven web experience that transforms a 3D environment in real time based on the user's thoughts.

As users type, the application analyzes emotional intent and dynamically updates the entire experience—including lighting, particles, camera movement, colors, and 3D scenes—to create an interactive visualization of emotion.

---

## 🚀 Live Demo

🔗 **Website:** https://your-vercel-url.vercel.app

📦 **Repository:** https://github.com/mohamednasserdev/Moodscape

---

## 📸 Preview

> Replace these images with screenshots or GIFs.

| Home | Happy | Sad |
|------|-------|-----|
| ![](./public/screenshots/home.png) | ![](./public/screenshots/happy.png) | ![](./public/screenshots/sad.png) |

---

# 📑 Table of Contents

- Features
- Tech Stack
- Project Architecture
- Installation
- Running the Project
- Mood Engine
- Performance
- Accessibility
- Future Improvements
- License

---

# ✨ Features

### 🧠 Real-Time Emotion Analysis

A lightweight keyword-based NLP engine analyzes text instantly and calculates:

- Happy
- Sad
- Angry
- Calm
- Anxious

Each result includes:

- Mood
- Emotional intensity
- Confidence score

---

### 🌍 Dynamic 3D Environment

Every detected emotion loads a dedicated Three.js scene featuring:

- Custom geometry
- Lighting presets
- Camera behavior
- Animated objects
- Unique atmosphere

Scenes are lazy-loaded to maximize performance.

---

### ✨ Reactive Particle System

Mood-specific particle effects rendered on a separate canvas.

Examples include:

- 🔥 Floating embers
- 🌧 Falling rain
- ⚡ Fire sparks
- 🌊 Sine-wave particles
- 🌌 Chaotic scatter

Particle count scales dynamically with emotional intensity.

---

### 📖 Emotional Timeline

Every mood transition is logged with:

- Emoji
- Mood
- Timestamp
- Intensity

History stores the latest 20 emotional states.

---

### 🎨 Theme Engine

Instead of changing hundreds of CSS classes, Moodscape updates global CSS variables.

The interface instantly adapts:

- Colors
- Shadows
- Gradients
- Motion
- Spacing

---

### ⚡ Optimized Rendering

Performance optimizations include:

- React.memo
- Dynamic imports
- React Suspense
- Lazy-loaded scenes
- Demand-based rendering
- DPR capped to 2x
- useCallback optimizations

---

### ♿ Accessibility

- Keyboard navigation
- Skip links
- ARIA labels
- Reduced motion support
- Semantic HTML

---

# 🏗 Project Architecture

```
src/
├── app/
├── components/
│   ├── ui/
│   ├── mood/
│   ├── timeline/
│   └── three/
│
├── features/
│   ├── mood-engine/
│   └── particle-engine/
│
├── scenes/
│   ├── HappyScene/
│   ├── SadScene/
│   ├── AngryScene/
│   ├── CalmScene/
│   ├── AnxietyScene/
│   └── NeutralScene/
│
├── stores/
├── hooks/
├── constants/
├── styles/
├── types/
└── utils/
```

---

## State Management

Powered by **Zustand** using isolated slices.

Each feature communicates only through actions.

No component directly mutates global state.

---

## Rendering Flow

```
User Input
      │
      ▼
Mood Engine
      │
      ▼
Zustand Store
      │
      ├──────────────┐
      ▼              ▼
Theme Engine    Particle Engine
      │              │
      └──────┬───────┘
             ▼
      Three.js Scene
```

---

# 🛠 Tech Stack

| Category | Technology |
|------------|------------|
| Framework | React 19 |
| Language | TypeScript 5 |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| 3D Graphics | Three.js |
| Renderer | React Three Fiber |
| Helpers | Drei |
| State | Zustand |
| Validation | Zod |
| Utilities | clsx + tailwind-merge |

---

# 🎭 Mood Scenes

| Mood | Theme | Camera | Particles |
|------|--------|----------|------------|
| 😊 Happy | Golden & Warm | Gentle Drift | Floating Embers |
| 😢 Sad | Deep Blue | Slow Sink | Rain |
| 😠 Angry | Crimson Red | Camera Shake | Fire Sparks |
| 😌 Calm | Ocean Teal | Orbital Breath | Wave Rings |
| 😰 Anxious | Purple Chaos | Micro Jitter | Erratic Scatter |
| 😐 Neutral | Gray Minimal | Static | Soft Drift |

---

# ⚡ Performance Strategy

- Lazy-loaded scenes
- Code splitting
- Suspense boundaries
- React.memo
- useCallback
- Demand rendering
- Particle scaling
- Optimized DPR
- Minimal rerenders

---

# 📦 Installation

Clone the repository

```bash
git clone https://github.com/yourusername/Moodscape.git
```

Navigate into the project

```bash
cd Moodscape
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

Production build

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

# 📂 Environment Variables

Currently no environment variables are required.

Future AI integration:

```
VITE_CLAUDE_API_KEY=your_api_key
```

---

# 🗺 Roadmap

- [ ] AI-powered sentiment analysis
- [ ] Claude API integration
- [ ] Emotional DNA visualization
- [ ] Ambient audio landscapes
- [ ] Voice input
- [ ] Shareable mood snapshots
- [ ] Local storage persistence
- [ ] Cloud synchronization
- [ ] Multi-language support

---

# 🤝 Contributing

Contributions, suggestions, and feature requests are welcome.

Feel free to fork the repository and submit a pull request.

---

# 📄 License

Distributed under the MIT License.

---

# 👨‍💻 Author

**Mohamed__Nasser**

Frontend Developer

GitHub:
https://github.com/mohamednasserdev

---

## ⭐ Support

If you enjoyed this project, consider giving it a ⭐ on GitHub.
