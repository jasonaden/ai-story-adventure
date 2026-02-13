# AI Story Adventure - Project Specification

## Overview
Interactive AI-powered storytelling where player choices dynamically shape the narrative. Built as the fourth high school portfolio project to showcase immersive, personal narrative experiences.

## Portfolio Position
Completes the spectrum:
1. **Debate Simulator** — Solo, cerebral, watch AI
2. **Beat Maker** — Solo, creative, make something  
3. **Trivia Game** — Multiplayer, competitive, play together
4. **Story Adventure** — Solo, immersive, personal narrative

## Core Features

### 1. Genre Selection
**Starting screen with 4 genre options:**
- 🚀 **Sci-Fi** — Space exploration, alien encounters, time travel
- 🔍 **Mystery** — Detective work, clues, plot twists
- ⚔️ **Fantasy** — Magic, quests, mythical creatures
- 😂 **Comedy** — Absurd situations, witty dialogue, unexpected twists

**Tech:** Simple menu with large, clickable genre cards

### 2. Story Structure
**5-7 choice points per playthrough:**
- Opening scene sets the stage
- Each choice point presents 2-3 options
- AI generates coherent narrative continuation based on choice
- Branching paths lead to different outcomes
- Final choice determines ending variant

**Constraints:**
- Keep scenes to 2-3 paragraphs max (mobile-friendly)
- Choices should be clear and meaningful
- No dead ends — every path leads to an ending

### 3. Visual Presentation
**Clean, readable UI:**
- Dark theme for immersion
- Large, readable text (16-18px body, 24-32px titles)
- ASCII art borders/dividers for atmosphere
- Smooth transitions between scenes
- Progress indicator (choice 1/6, 2/6, etc.)

**Optional enhancement:** Genre-specific ASCII art scenes

### 4. AI Integration (Ollama)
**Story generation requirements:**
- Use `llama3.2:latest` via Ollama API
- Genre-specific prompts for consistency
- Track story context (previous choices + narrative)
- Generate 2-3 choice options per scene
- Create coherent ending based on path taken

**Prompt structure:**
```
Genre: [selected genre]
Story so far: [narrative summary]
Last choice: [what player chose]
Generate: Next scene (2-3 paragraphs) + 2-3 choice options
```

### 5. Endings System
**3-5 possible endings per genre:**
- Determined by cumulative choices
- Each ending has unique outcome text
- Simple classification (e.g., "Heroic," "Cautious," "Chaotic")
- Display ending type at completion

**Post-story:**
- "Your ending: The Diplomat's Victory"
- "Play again?" button to restart with new genre

### 6. Persistence (Optional)
**LocalStorage for replay value:**
- Save completed story paths
- Show "endings discovered" counter
- Encourage replaying for different outcomes

## Technical Stack

**Frontend:**
- React 18 + Vite
- CSS for dark theme + animations
- No heavy dependencies

**AI:**
- Ollama API (`localhost:11434`)
- Model: `llama3.2:latest`
- Non-streaming (simpler, works for this use case)

**State Management:**
- React hooks (useState, useEffect)
- Story context object tracking choices

## File Structure
```
ai-story-adventure/
├── package.json
├── vite.config.js
├── index.html
├── README.md
├── PROJECT_SPEC.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── GenreSelect.jsx     # Initial genre picker
    │   ├── StoryScene.jsx      # Narrative text + choices
    │   ├── Ending.jsx          # Final outcome screen
    │   └── ProgressBar.jsx     # Choice counter
    ├── api/
    │   └── ollama.js           # Story generation API
    ├── utils/
    │   └── storyEngine.js      # Context tracking, choice logic
    └── styles/
        └── App.css             # Dark theme, typography
```

## Development Steps

### Phase 1: UI Components (Sub-agent: story-ui)
1. Create Vite + React project structure
2. Build GenreSelect component (4 genre cards)
3. Build StoryScene component (narrative + choice buttons)
4. Build Ending component (outcome + replay)
5. Build ProgressBar component (simple counter)
6. Create dark theme CSS with good typography
7. Wire up basic state flow (genre → story → ending)

### Phase 2: AI Integration (Sub-agent: story-ollama)
1. Create `api/ollama.js` with story generation
2. Build genre-specific prompt templates
3. Implement context tracking (previous choices)
4. Create choice generation logic
5. Build ending determination system
6. Add error handling for Ollama availability
7. Test story coherence across choices

## Success Criteria
- ✅ All 4 genres work and generate coherent stories
- ✅ 5-7 choice points feel meaningful
- ✅ Endings vary based on player choices
- ✅ UI is clean, readable, mobile-friendly
- ✅ Story flows naturally without obvious AI quirks
- ✅ Fast enough (no more than 3-5s per generation)

## Testing Checklist
- [ ] Genre selection works (all 4 genres)
- [ ] Story scenes generate coherently
- [ ] Choices affect narrative progression
- [ ] Endings vary based on path taken
- [ ] Progress bar updates correctly
- [ ] "Play again" restarts cleanly
- [ ] Mobile responsive (test on narrow viewport)
- [ ] Ollama connection error is handled gracefully

## Why This Completes the Portfolio
**Demonstrates:**
- AI narrative generation (vs. debate = conversation, trivia = Q&A)
- User agency and choice (vs. beat maker = creation tool)
- Immersive experience (vs. trivia = competitive)
- Replayability and branching (vs. debate = linear)

**High school appeal:**
- Personal storytelling
- "What's your ending?" shareability
- Quick to finish (5-10 minutes)
- Infinite variety (different genres + choices)

---

**Ship target:** Before Jason wakes up (autonomous build)
**Repo:** https://github.com/jasonaden/ai-story-adventure
**Ollama:** Already running (`llama3.2:latest` installed)
