# Blueprint: 오늘 뭐하지? 휘.ver (What should we do today? Hwi ver.)

## 1. Overview
A personalized play curation web application for infants (0-24 months), specifically tailored for "Hwi". It analyzes the baby's developmental stage and current lifestyle (feeding, sleeping, condition) to provide immediate, high-quality play suggestions.

**Persona:** A kind play mentor and developmental expert who understands the parent's heart.

## 2. Detailed Outline & Features

### Core Capabilities
- **Personalized Input:** Captures months/days, feeding cycles, sleep patterns, and current condition.
- **Developmental Matching Logic:** Filters activities based on motor skills (fine/gross), sensory (visual/auditory), attachment, and cognitive milestones.
- **Lifestyle Matching Logic:** 
    - Post-feeding (<1hr): Low-intensity, upright play to prevent spitting up.
    - Pre-sleep (1-2hrs): Calming activities to promote sleep.
    - Post-nap: High-energy, active play.
- **Timeline View:** Visual schedule (Morning/Afternoon/Evening) of recommended activities.
- **Detail Cards:** Comprehensive guides including "Why it's good for Hwi", preparation, cost (mostly free/low-cost), and steps.
- **Regenerate Feature:** Instantly swap a recommendation if it's not feasible at the moment.

### Visual Design System
- **Theme:** Warm, encouraging, and professional.
- **Colors (Pastel Palette):**
    - Cream Yellow: Backgrounds and warmth.
    - Baby Pink: Accents and highlights.
    - Mint Green: Success states and refreshing elements.
    - Soft Grey: Text and borders.
- **Typography:** Expressive, readable fonts (Min 16px). Large headers for readability while holding a baby.
- **Interactions:** Large touch targets (min 48px), soft shadows ("lifted" look), and subtle background textures.
- **Mobile First:** Optimized for one-handed operation.

### Technical Stack
- **Frontend:** Vanilla HTML5, CSS3 (Baseline features).
- **Architecture:** Modular JavaScript with state-driven rendering.
- **Data:** Local JSON-based Play Database.

## 3. Implementation Plan

### Phase 1: Foundation & Design
- [x] Create `blueprint.md`.
- [x] Set up `style.css` with CSS variables and global resets.
- [x] Implement the base `index.html` structure.

### Phase 2: Input & Data Modeling
- [x] Create `PlayDatabase.js` (integrated into `main.js`) with activity sets.
- [x] Develop input form with state management.
- [x] Implement logic to calculate "Play State" based on inputs.

### Phase 3: Recommendation Engine & Timeline
- [x] Implement filtering logic (months + lifestyle constraints).
- [x] Develop visual timeline and play cards.
- [x] Add "Regenerate" functionality.

### Phase 4: Polish & Personalization
- [x] Add warm, personalized copy using "Hwi".
- [x] Implement animations (fade-ins, smooth transitions).
- [x] Final responsive check and accessibility audit.
