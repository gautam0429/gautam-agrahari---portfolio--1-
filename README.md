# Gautam Agrahari — Full Stack MERN & AI Developer Portfolio

A high-performance, single-page professional compilation showcasing distributed systems, interactive layouts, responsive design, and intelligent automation. 

---

## 🛠️ Architectural & Technical Highlights

This portfolio is not just a visual card; it is a live demonstration of modern interactive engineering principles.

### 1. High-Performance Client-Side Parallax
Both the **3D Interactive Character** (`/src/components/InteractiveCharacter.tsx`) and the **Interactive Orb** (`/src/components/InteractiveOrb.tsx`) leverage low-resource rendering patterns to maximize performance:
* **Linear Interpolation (LERP)**: To prevent jerky cursor behavior, mouse positions are mapped to normalized coordinates `[-1, 1]` and smoothed out over frame updates using:
  $$\text{current} = \text{current} + (\text{target} - \text{current}) \times \text{interpolation factor}$$
  This creates fluid, natural head and shoulder tracking.
* **Frame-Rate Alignment**: Mouse-movement listeners process events by setting states that are processed inside a `requestAnimationFrame` loop. This avoids excessive layout thrashing and limits viewport recalculations to browser vertical sync periods (typically 60Hz/120Hz).
* **3D Perspective Matrices**: Pure CSS transformations (`perspective(1000px)`, `rotateX`, `rotateY`, `translateZ`) are computed lazily, bypassing canvas rendering engines for native hardware-accelerated GPU layer composites.

### 2. State & Style Consolidation
* **Type-Safe Data Contract**: Managed entirely through strict contract definitions inside `/src/types.ts` and loaded dynamically from `/src/data.ts` to ensure consistent visual parsing across custom lists.
* **Streamlined Tailwind Layouts**: High-contrast, accessibility-checked colors using deep dark slate (#070709) and clean violet indicators to highlight focal elements with zero CSS load bloat.
* **Unified Component Design**: Split cleanly into compartmentalized visual modules to secure rapid load times and clean separation of concerns.

---

## 🚀 Live Engineering Case Studies

### Project 1: Uber Clone — Real-Time Logistics Grid
* **Challenge**: Handling high-frequency ride-matching coordinates without crashing database state or bottle-necking connections.
* **Solution**: Developed 18+ REST endpoints backed by MongoDB indices targeting geographical spherical coordinates. Implemented JWT sessions and integrated bi-directional updates over WebSocket channels to handle continuous telemetry exchanges.

### Project 2: Whatsupninja Platform Core
* **Challenge**: Constructing MERN aggregations supporting multi-tenant metrics.
* **Solution**: Assembled high-performance MongoDB aggregation pipelines to process telemetry events, refining database retrieval paths and resolving critical memory allocation bottlenecks during peak traffic.

### Project 3: Autonomous Response Rover (Hardware/IoT)
* **Challenge**: Processing environmental sensor data over low-power wireless chips.
* **Solution**: Built an Arduino-controlled rover integrating thermal, LDR, and hazardous gas sensors. Designed custom signal-processing code to stabilize sensor readings and transmit hazard records over localized telemetry links.

---

## 📦 Project Directory Layout

```bash
├── src/
│   ├── components/            # Performance-tuned interactive UI components
│   │   ├── InteractiveCharacter.tsx   # Custom 3D tracker using LERP algorithms
│   │   ├── InteractiveOrb.tsx         # Orbiting stack model with 3D perspective
│   │   ├── Navbar.tsx                 # Fixed navigation with hover-shift states
│   │   └── ...
│   ├── data.ts                # Ground truth profile, experiences & project datasets
│   ├── types.ts               # Core TypeScript interface contracts
│   ├── App.tsx                # Master applet entry point
│   └── index.css              # Global Tailwind configuration imports
├── index.html                 # Main static HTML document
├── package.json               # Active production dependencies & compilation scripts
└── tsconfig.json              # TypeScript compilation specifications
```

---

## ⚙️ Development & Verification Commands

### Initializing Environment
Ensure Node v18+ is active, then fetch required dependencies:
```bash
npm install
```

### Running Development Server
To launch the hot-reloading dev environment on standard local interface:
```bash
npm run dev
```

### Verifying Quality Metrics
Always run the linter to ensure perfect type compliance and zero unresolved components:
```bash
npm run lint
```

### Compiling Production Bundle
To compile, perform tree-shaking, and export absolute static bundles into `/dist`:
```bash
npm run build
```
