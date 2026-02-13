const OLLAMA_BASE = 'http://localhost:11434';
const MODEL = 'llama3.2:latest';

// Genre-specific prompt templates
const GENRE_TEMPLATES = {
  'sci-fi': {
    setting: 'a futuristic science fiction universe with space travel, alien civilizations, and advanced technology',
    themes: 'exploration, discovery, survival, first contact, moral dilemmas about technology',
    tone: 'suspenseful and wonder-filled, with vivid descriptions of alien landscapes and technology',
  },
  mystery: {
    setting: 'a noir-tinged world of secrets, where nothing is as it seems',
    themes: 'investigation, deduction, suspicion, hidden motives, unexpected revelations',
    tone: 'tense and atmospheric, with carefully placed clues and red herrings',
  },
  fantasy: {
    setting: 'a rich fantasy realm of magic, ancient kingdoms, mythical creatures, and epic quests',
    themes: 'heroism, destiny, magical power, loyalty, the battle between light and darkness',
    tone: 'epic and immersive, with vivid magical imagery and a sense of wonder',
  },
  comedy: {
    setting: 'an absurd world where anything can happen and the unexpected is the norm',
    themes: 'absurdity, misunderstandings, wit, escalating chaos, unlikely heroes',
    tone: 'lighthearted and witty, with clever wordplay and escalating ridiculousness',
  },
};

/**
 * Check if Ollama is available and has the required model.
 * @returns {Promise<{available: boolean, models?: string[], error?: string}>}
 */
export async function checkOllamaAvailable() {
  try {
    const res = await fetch(`${OLLAMA_BASE}/api/tags`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const models = (data.models || []).map((m) => m.name);
    const hasModel = models.some((n) => n.startsWith('llama3.2'));
    return { available: true, hasModel, models };
  } catch (err) {
    return { available: false, error: err.message };
  }
}

/**
 * Build the prompt for story generation.
 */
function buildPrompt(genre, context, lastChoice) {
  const template = GENRE_TEMPLATES[genre];
  if (!template) throw new Error(`Unknown genre: ${genre}`);

  const isOpening = !lastChoice && (!context || context.sceneCount === 0);
  const scenesLeft = context ? Math.max(0, context.maxScenes - context.sceneCount) : 6;
  const isFinal = scenesLeft <= 1;

  let narrativeContext = '';
  if (context && context.narrativeSummary) {
    narrativeContext = `\nStory so far: ${context.narrativeSummary}`;
  }

  let choiceContext = '';
  if (lastChoice) {
    choiceContext = `\nThe player just chose: "${lastChoice}"`;
  }

  let sceneInstruction;
  if (isOpening) {
    sceneInstruction = 'Write an exciting opening scene that hooks the reader and establishes the setting and protagonist.';
  } else if (isFinal) {
    sceneInstruction = 'Write a climactic final scene that brings the story to a satisfying conclusion based on the choices made. Do NOT include choices — this is the ending.';
  } else {
    sceneInstruction = 'Write the next scene that naturally continues from the player\'s choice.';
  }

  const choiceInstruction = isFinal
    ? ''
    : `
After the narrative, provide exactly 3 distinct choices the player can make. Each choice should lead to a meaningfully different path.`;

  return `You are a master storyteller crafting an interactive ${genre} story set in ${template.setting}.
Themes: ${template.themes}
Tone: ${template.tone}
${narrativeContext}${choiceContext}

${sceneInstruction}

RULES:
- Write exactly 2-3 short paragraphs for the scene (keep it concise and punchy)
- Second person ("you") perspective
- Be vivid but brief${choiceInstruction}

Respond in this EXACT JSON format (no markdown, no code fences):
${isFinal ? '{"narrative": "your scene text here"}' : '{"narrative": "your scene text here", "choices": ["choice 1", "choice 2", "choice 3"]}'}`;
}

/**
 * Parse the AI response, handling edge cases.
 */
function parseResponse(text, isFinal) {
  // Strip markdown code fences if present
  let cleaned = text.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');

  // Try direct JSON parse
  try {
    const parsed = JSON.parse(cleaned);
    return validateParsed(parsed, isFinal);
  } catch {
    // Try to extract JSON from the text
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        return validateParsed(parsed, isFinal);
      } catch {
        // Try fixing common JSON issues: extract fields manually
        try {
          return extractFieldsManually(jsonMatch[0], isFinal);
        } catch {
          // Fall through
        }
      }
    }

    // Last resort: extract narrative and choices manually
    return extractFallback(cleaned, isFinal);
  }
}

/**
 * Extract narrative and choices from malformed JSON by regex.
 */
function extractFieldsManually(jsonStr, isFinal) {
  // Extract narrative: everything between "narrative": " and the next ", "choices" or end
  const narrativeMatch = jsonStr.match(/"narrative"\s*:\s*"([\s\S]*?)"\s*(?:,\s*"choices"|$|\})/);
  if (!narrativeMatch) throw new Error('Cannot extract narrative');

  const narrative = narrativeMatch[1].replace(/\\n/g, '\n').replace(/\\"/g, '"');

  if (isFinal) {
    return { narrative, choices: [] };
  }

  // Extract choices array
  const choicesMatch = jsonStr.match(/"choices"\s*:\s*\[([\s\S]*?)\]/);
  if (choicesMatch) {
    // Extract individual quoted strings
    const choiceStrings = [];
    const re = /"([^"]+)"/g;
    let m;
    while ((m = re.exec(choicesMatch[1])) !== null) {
      choiceStrings.push(m[1]);
    }
    if (choiceStrings.length >= 2) {
      return { narrative, choices: choiceStrings.slice(0, 3) };
    }
  }

  return { narrative, choices: ['Proceed cautiously', 'Take bold action', 'Look for another way'] };
}

function validateParsed(parsed, isFinal) {
  if (!parsed.narrative || typeof parsed.narrative !== 'string') {
    throw new Error('Missing narrative in response');
  }

  if (!isFinal) {
    if (!Array.isArray(parsed.choices) || parsed.choices.length < 2) {
      throw new Error('Missing or insufficient choices');
    }
    // Ensure 2-3 choices, trim to 3 max
    parsed.choices = parsed.choices.slice(0, 3).map((c) => String(c).trim());
  }

  return {
    narrative: parsed.narrative.trim(),
    choices: isFinal ? [] : parsed.choices,
  };
}

function extractFallback(text, isFinal) {
  // If we can't parse JSON at all, use the whole text as narrative
  // and generate generic choices
  const narrative = text.replace(/choices?:[\s\S]*/i, '').trim();

  if (isFinal || !narrative) {
    return { narrative: narrative || text, choices: [] };
  }

  return {
    narrative,
    choices: [
      'Proceed cautiously',
      'Take bold action',
      'Look for another way',
    ],
  };
}

/**
 * Generate a story scene using Ollama.
 * @param {string} genre - One of: sci-fi, mystery, fantasy, comedy
 * @param {object|null} context - StoryContext serialized state
 * @param {string|null} lastChoice - The player's last choice text
 * @returns {Promise<{narrative: string, choices: string[]}>}
 */
export async function generateStoryScene(genre, context = null, lastChoice = null) {
  const scenesLeft = context ? Math.max(0, context.maxScenes - context.sceneCount) : 6;
  const isFinal = scenesLeft <= 1 && context && context.sceneCount > 0;

  const prompt = buildPrompt(genre, context, lastChoice);

  let res;
  try {
    res = await fetch(`${OLLAMA_BASE}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        prompt,
        stream: false,
        options: {
          temperature: 0.8,
          num_predict: 1024,
        },
      }),
    });
  } catch (err) {
    throw new Error(
      `Cannot connect to Ollama. Make sure it's running on ${OLLAMA_BASE}. Error: ${err.message}`
    );
  }

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Ollama API error (${res.status}): ${body}`);
  }

  const data = await res.json();
  if (!data.response) {
    throw new Error('Empty response from Ollama');
  }

  return parseResponse(data.response, isFinal);
}

export { GENRE_TEMPLATES };
