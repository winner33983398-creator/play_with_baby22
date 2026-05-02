# Blueprint: 오늘 뭐하지? 휘.ver (What should we do today? Hwi ver.)

## 1. Overview
A personalized play curation web application for infants (0-24 months), specifically tailored for "Hwi". It analyzes the baby's developmental stage and current lifestyle (feeding, sleeping, condition) to provide 4 daily, high-quality, non-repetitive play suggestions.

**Core Goal:** Help parents engage in quality interaction without stress using everyday household items.
**Persona:** A kind play mentor and 소아 발달 전문가 (Developmental Expert).

## 2. Detailed Outline & Features

### Core Capabilities
- **Precision Age Calculation:** Uses birthdate to calculate age in **Weeks**, allowing for granular developmental matching.
- **Lifestyle Analysis:** 
    - Input feeding frequency and last feeding time.
    - Automatic detection of "post-feeding" (within 1 hour) and "pre-sleep" (evening/night) states.
    - Input current condition (wonder weeks, teething, etc.) to filter out unsuitable plays.
- **Timeline-based 4-Play Curation:**
    - ☀️ **Morning (Gross Motor):** Energy release after waking up.
    - 🍼 **Day (Static/Cognitive):** Safe, low-intensity play for post-feeding.
    - 🧸 **Afternoon (Fine Motor/Sensory):** Cognitive stimulation during peak alertness.
    - 🌙 **Evening (Attachment/Stability):** Calming activities for bedtime routine.
- **Weekly Duplication Prevention:** Uses `localStorage` to ensure play activities don't repeat within a 7-day window.
- **DIY Focus:** Emphasizes 0-cost toys made from paper cups, tissue rolls, post-its, etc.

### Visual Design System (Modern & Warm)
- **Baseline CSS Features:** Container queries, Cascade layers, OKLCH color space.
- **Theme:** Warm, encouraging, and premium.
- **Visuals:** 
    - Premium noise texture on the background.
    - Multi-layered drop shadows for depth.
    - Interactive "glow" effects on primary buttons and chips.
- **Colors (OKLCH):**
    - Cream Yellow: Background (`oklch(0.98 0.03 85)`).
    - Baby Pink: Accents (`oklch(0.85 0.12 15)`).
    - Mint Green: Secondary elements (`oklch(0.92 0.08 150)`).
- **Typography:** Expressive headers (Gaegu), readable body (Nanum Gothic).

### Technical Stack
- **Frontend:** Vanilla HTML5, CSS3, ES Modules.
- **Components:** Custom Web Component (`<hwi-play-card>`) for encapsulated logic and styles.
- **Data:** Comprehensive 50+ item play database indexed by age and category.

## 3. Implementation Status

### Phase 1: Data & Logic (Completed)
- [x] Defined comprehensive `PlayDatabase.js` with 50+ items.
- [x] Implemented `AgeCalculator.js` for week-based age and lifestyle status.
- [x] Implemented `CurationEngine.js` with non-repetitive selection logic.

### Phase 2: Web Components & UI (Completed)
- [x] Designed `index.html` with responsive input form and timeline view.
- [x] Implemented `HwiPlayCard` component with detailed guide view.
- [x] Added premium styling and animations in `style.css`.

### Phase 3: Interactive Features (Completed)
- [x] Implemented individual "Regenerate" functionality.
- [x] Integrated lifestyle-aware filtering (e.g., no tummy time post-feeding).
- [x] Added persistent tracking of used plays in `localStorage`.

### Phase 4: Validation & Polish (Completed)
- [x] Verified mobile responsiveness and touch-friendly UI.
- [x] Polished Korean copy for a 다정한 (kind) tone.
- [x] Ensured accessibility standards.
