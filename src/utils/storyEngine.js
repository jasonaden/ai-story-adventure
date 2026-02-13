/**
 * StoryEngine - Context tracking and ending determination for AI Story Adventure.
 */

const ENDINGS = {
  'sci-fi': [
    { id: 'explorer', title: 'The Explorer', description: 'You ventured into the unknown, charting new frontiers that no one had dared to reach. The stars themselves seemed to welcome you home.', keywords: ['explore', 'discover', 'investigate', 'scan', 'venture', 'chart', 'search'] },
    { id: 'diplomat', title: 'The Diplomat', description: 'Through patience and understanding, you forged an alliance between species that had been at odds for centuries. Peace, at last, echoed across the galaxy.', keywords: ['negotiate', 'talk', 'ally', 'peace', 'diplomacy', 'communicate', 'trust', 'cooperate'] },
    { id: 'survivor', title: 'The Survivor', description: 'Against impossible odds, you fought your way through every danger the cosmos threw at you. Battered but unbroken, you lived to tell the tale.', keywords: ['fight', 'survive', 'defend', 'escape', 'run', 'hide', 'evade', 'attack'] },
    { id: 'visionary', title: 'The Visionary', description: 'You saw what others couldn\'t — the pattern behind the chaos. Your insight changed the course of history for every civilization in the sector.', keywords: ['think', 'plan', 'analyze', 'hack', 'technology', 'build', 'create', 'solve'] },
  ],
  mystery: [
    { id: 'detective', title: 'The Detective', description: 'Your sharp mind and relentless pursuit of truth cracked the case wide open. Justice was served, and the city breathed a sigh of relief.', keywords: ['investigate', 'clue', 'examine', 'search', 'question', 'deduce', 'evidence', 'analyze'] },
    { id: 'accomplice', title: 'The Accomplice', description: 'Somewhere along the way, the lines blurred. You found yourself deeper in the conspiracy than you ever imagined — and there was no going back.', keywords: ['help', 'cover', 'lie', 'hide', 'secret', 'deal', 'bribe', 'cooperate'] },
    { id: 'victim', title: 'The Victim', description: 'You got too close to the truth, and the truth bit back. But even in defeat, the seeds of justice you planted would eventually bloom.', keywords: ['confront', 'alone', 'rush', 'reckless', 'danger', 'risk', 'challenge'] },
    { id: 'shadow', title: 'The Shadow', description: 'You solved the case from the darkness, never revealing yourself. The world will never know your name, but the guilty will never forget your presence.', keywords: ['sneak', 'observe', 'watch', 'follow', 'stealth', 'quiet', 'careful', 'wait'] },
  ],
  fantasy: [
    { id: 'hero', title: 'The Hero', description: 'With courage in your heart and steel in your hand, you stood against the darkness and won. Bards will sing of your deeds for a thousand years.', keywords: ['fight', 'brave', 'attack', 'charge', 'protect', 'defend', 'stand', 'confront'] },
    { id: 'trickster', title: 'The Trickster', description: 'Why fight when you can outwit? Your cunning turned every enemy into a pawn and every trap into an opportunity. The realm owes you a debt it doesn\'t even know about.', keywords: ['trick', 'sneak', 'clever', 'steal', 'deceive', 'outsmart', 'bluff', 'disguise'] },
    { id: 'sage', title: 'The Sage', description: 'Knowledge was your greatest weapon. Through ancient wisdom and careful study, you unraveled the mysteries that had plagued the realm for ages.', keywords: ['study', 'learn', 'magic', 'read', 'spell', 'ancient', 'wisdom', 'knowledge', 'research'] },
    { id: 'guardian', title: 'The Guardian', description: 'You chose to protect rather than conquer. The people you saved became your legacy, and the land flourished under your watchful eye.', keywords: ['protect', 'save', 'help', 'heal', 'guard', 'shield', 'mercy', 'spare'] },
    { id: 'wanderer', title: 'The Wanderer', description: 'The quest ended, but your journey never did. You walked on, always seeking the next horizon, forever changed by the magic you\'d witnessed.', keywords: ['explore', 'travel', 'wander', 'continue', 'journey', 'move', 'leave', 'seek'] },
  ],
  comedy: [
    { id: 'fool', title: 'The Fool', description: 'Through sheer luck and blissful ignorance, you stumbled into the most improbable victory in recorded history. Nobody understands how. Least of all you.', keywords: ['random', 'weird', 'silly', 'accident', 'stumble', 'oops', 'luck', 'confused'] },
    { id: 'mastermind', title: 'The Mastermind', description: 'It looked like chaos, but every absurd move was calculated. You played everyone like a fiddle and walked away with everything. Respect.', keywords: ['plan', 'trick', 'smart', 'clever', 'scheme', 'outsmart', 'calculate', 'strategy'] },
    { id: 'chaos-agent', title: 'The Chaos Agent', description: 'You didn\'t just break the rules — you set them on fire and danced in the ashes. The world will never be the same, and honestly, it\'s probably better for it.', keywords: ['chaos', 'destroy', 'break', 'wild', 'crazy', 'bold', 'reckless', 'extreme'] },
    { id: 'friend', title: 'The Unlikely Friend', description: 'Against all odds, you made friends with everyone — even the villain. Turns out the real treasure was the absurd connections you made along the way.', keywords: ['friend', 'talk', 'help', 'kind', 'nice', 'befriend', 'hug', 'laugh', 'peace'] },
  ],
};

const MAX_SCENES = 6;

export class StoryContext {
  constructor(genre) {
    this.genre = genre;
    this.choices = [];       // Array of choice strings the player picked
    this.narratives = [];    // Array of scene narrative texts
    this.sceneCount = 0;
    this.maxScenes = MAX_SCENES;
  }

  /** Record a scene and the player's choice. */
  addScene(narrative, choice = null) {
    this.narratives.push(narrative);
    if (choice !== null) {
      this.choices.push(choice);
    }
    this.sceneCount++;
  }

  /** Get a summary of the story so far (for prompt context). Keep it compact. */
  get narrativeSummary() {
    if (this.narratives.length === 0) return '';
    // Use last 2 narratives + all choices for context (keeps prompt size manageable)
    const recentNarratives = this.narratives.slice(-2);
    const choiceSummary = this.choices.length > 0
      ? `Player choices so far: ${this.choices.join(' → ')}.`
      : '';
    return `${choiceSummary} Recent events: ${recentNarratives.join(' ')}`.trim();
  }

  get isComplete() {
    return this.sceneCount >= this.maxScenes;
  }

  /** Serialize for localStorage or prompt injection. */
  serialize() {
    return {
      genre: this.genre,
      choices: this.choices,
      narratives: this.narratives,
      sceneCount: this.sceneCount,
      maxScenes: this.maxScenes,
      narrativeSummary: this.narrativeSummary,
    };
  }

  /** Restore from serialized data. */
  static deserialize(data) {
    const ctx = new StoryContext(data.genre);
    ctx.choices = data.choices || [];
    ctx.narratives = data.narratives || [];
    ctx.sceneCount = data.sceneCount || 0;
    ctx.maxScenes = data.maxScenes || MAX_SCENES;
    return ctx;
  }

  /** Save to localStorage. */
  save(key = 'storyContext') {
    try {
      localStorage.setItem(key, JSON.stringify(this.serialize()));
    } catch {
      // localStorage unavailable (SSR, quota, etc.)
    }
  }

  /** Load from localStorage. */
  static load(key = 'storyContext') {
    try {
      const data = localStorage.getItem(key);
      if (!data) return null;
      return StoryContext.deserialize(JSON.parse(data));
    } catch {
      return null;
    }
  }
}

/**
 * Determine the ending based on the player's choices.
 * Scores each ending variant by keyword matches against all choices made.
 */
export function determineEnding(context) {
  const genre = context.genre || context;
  const choices = context.choices || [];
  const genreEndings = ENDINGS[genre];

  if (!genreEndings) {
    return { id: 'unknown', title: 'The Unknown', description: 'Your story ends in mystery.' };
  }

  // Score each ending by keyword matches across all choices
  const choiceText = choices.join(' ').toLowerCase();

  const scores = genreEndings.map((ending) => {
    let score = 0;
    for (const keyword of ending.keywords) {
      if (choiceText.includes(keyword)) {
        score++;
      }
    }
    return { ending, score };
  });

  // Sort by score descending
  scores.sort((a, b) => b.score - a.score);

  // If no keywords matched, pick a random ending
  if (scores[0].score === 0) {
    const idx = Math.floor(Math.random() * genreEndings.length);
    return { ...genreEndings[idx] };
  }

  return { ...scores[0].ending };
}

/**
 * Get all possible endings for a genre (for UI display).
 */
export function getGenreEndings(genre) {
  return ENDINGS[genre] || [];
}

export { ENDINGS, MAX_SCENES };
