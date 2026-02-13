# AI Story Adventure

Interactive AI-powered storytelling where your choices shape the narrative.

## Features

- **4 Unique Genres** - Sci-fi, Mystery, Fantasy, Comedy
- **Dynamic Story Generation** - AI creates unique narratives based on your choices
- **Multiple Endings** - 4-5 different endings per genre
- **Branching Paths** - 6 choice points with meaningful decisions
- **Story Persistence** - Save and replay different paths (localStorage)
- **Immersive UI** - Clean, readable dark theme with smooth transitions

## Tech Stack

- React 18 + Vite
- Ollama (llama3.2:latest)
- LocalStorage for progress tracking

## Setup

1. **Install Ollama**:
   ```bash
   brew install ollama
   brew services start ollama
   ollama pull llama3.2:latest
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**: http://localhost:5173

## How It Works

1. Choose a genre (Sci-fi, Mystery, Fantasy, or Comedy)
2. Read the opening scene
3. Make choices that affect the story direction
4. Experience AI-generated narrative branches
5. Discover your unique ending
6. Replay to explore different paths

## Endings

Each genre has 4-5 unique endings based on your choices:

### Sci-Fi
- The Explorer - Bold, discovery-focused
- The Diplomat - Peaceful, negotiation-focused
- The Survivor - Cautious, safety-focused
- The Commander - Strategic, leadership-focused

### Mystery
- The Detective - Analytical, methodical
- The Vigilante - Bold, justice-focused
- The Accomplice - Morally complex
- The Observer - Cautious, information-focused

### Fantasy
- The Hero - Brave, traditional
- The Trickster - Clever, unconventional
- The Sage - Wise, knowledge-focused
- The Dark Lord - Power-focused
- The Wanderer - Free-spirited

### Comedy
- The Fool - Chaos, absurdity
- The Mastermind - Clever plans
- The Chaos Agent - Unpredictable
- The Straight Man - Rational in madness

## Browser Testing

Run `npm run dev` and test:
- Genre selection (all 4 genres load)
- Story generation (6 scenes with choices)
- Choice progression (choices affect narrative)
- Endings (different outcomes based on choices)
- Progress tracking (scene counter updates)
- Play again (reset works cleanly)

## Portfolio Context

Built as the fourth high school project to showcase immersive, AI-powered narrative experiences. Completes the portfolio arc:

1. **AI Debate Simulator** - Cerebral (watch AI work)
2. **Beat Maker** - Creative (make something)
3. **AI Trivia Game** - Competitive (play with friends)
4. **AI Story Adventure** - Immersive (personal narrative)

Built in one night with autonomous sub-agents.
