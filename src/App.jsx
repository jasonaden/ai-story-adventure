import { useState, useCallback } from 'react'
import GenreSelect from './components/GenreSelect'
import StoryScene from './components/StoryScene'
import Ending from './components/Ending'
import ProgressBar from './components/ProgressBar'

const TOTAL_CHOICES = 6

// Placeholder story data (will be replaced by Ollama integration)
const PLACEHOLDER_SCENES = {
  'sci-fi': [
    { text: "Your ship drops out of hyperspace near an uncharted planet. The sensors detect faint energy signatures from the surface — something is alive down there. Your co-pilot glances at you nervously.\n\n\"Captain, we're picking up two distinct signals. One from the northern hemisphere, steady and artificial. The other from the south — organic, pulsing, massive.\"", choices: ["Investigate the artificial signal", "Head toward the organic signal", "Scan from orbit first"] },
    { text: "You guide the ship lower through the atmosphere. The clouds part to reveal a sprawling landscape of crystalline structures, glowing faintly purple in the dim starlight. As you descend, your communications array crackles to life.\n\nA voice — unmistakably synthetic — speaks: \"Welcome, traveler. We have waited 10,000 years for contact.\"", choices: ["Respond peacefully", "Raise shields and proceed with caution"] },
    { text: "The crystalline city grows larger in your viewport. Towering spires reflect light in impossible patterns. A landing pad illuminates ahead of you, as if the city itself is guiding you in.\n\nYour engineer reports: \"Captain, the ship's systems are being... optimized. Whatever this technology is, it's decades ahead of ours.\"", choices: ["Land on the pad", "Pull up and maintain distance", "Send a drone first"] },
    { text: "As you step onto the crystalline surface, the ground hums beneath your boots. Holographic figures materialize around you — tall, elegant beings made of light.\n\n\"We are the Archivists,\" the lead figure says. \"Our civilization transcended physical form millennia ago. We preserved this city as a beacon. You are the first to answer.\"", choices: ["Ask about their technology", "Ask why they called for help"] },
    { text: "The Archivist's expression shifts — something like sadness crosses its luminous face. \"Our knowledge is vast, but our power source is fading. In thirty cycles, this beacon goes dark forever. We offer you a choice.\"\n\nTwo pedestals rise from the ground. One glows blue, the other gold.", choices: ["Take the blue crystal — their knowledge archive", "Take the gold crystal — their power technology"] },
    { text: "The crystal pulses warmly in your hands. The Archivists bow in unison. \"You have chosen wisely, traveler. Carry our legacy among the stars.\"\n\nAs your ship breaks atmosphere, you look back at the crystalline city one last time, its lights dimming but not yet gone.", choices: ["Set course for home", "Broadcast the beacon's location to other ships"] },
  ],
  'mystery': [
    { text: "The letter arrives at midnight, slipped under your office door. No return address, no stamp. Just your name in careful handwriting and a single sentence inside:\n\n\"The Hargrove diamond was never stolen. It was hidden. Room 14, The Seaside Inn. Come alone.\"", choices: ["Go to the Seaside Inn immediately", "Research the Hargrove diamond first", "Call your partner for backup"] },
    { text: "The Seaside Inn is a crumbling Victorian building at the edge of town. The front desk clerk barely looks up as you sign in. Room 14 is on the second floor, at the end of a long hallway.\n\nThe door is unlocked. Inside, you find a desk covered in old photographs and a journal. A sticky note reads: \"Start with page 47.\"", choices: ["Read page 47", "Examine the photographs first"] },
    { text: "The journal tells a story of betrayal. The Hargrove diamond wasn't taken by a thief — it was hidden by Eleanor Hargrove herself, to keep it from her husband's gambling debts. She trusted one person with the secret: the family butler, Mr. Chen.\n\nA newspaper clipping falls from the journal. Mr. Chen passed away last week.", choices: ["Visit the Chen family", "Search for Eleanor Hargrove", "Look for more clues in the room"] },
    { text: "Among the photographs, you notice something odd — one photo shows the Hargrove mansion's garden, but there's a marking on the sundial that doesn't match the others. It looks like a compass bearing.\n\nYour phone buzzes. An unknown number: \"Are you making progress, detective?\"", choices: ["Reply to the message", "Ignore it and follow the sundial clue", "Trace the phone number"] },
    { text: "The sundial in the Hargrove garden is exactly as pictured. You follow the compass bearing — 270 degrees west — and it leads to an old oak tree. At its base, partially hidden by roots, is a weathered metal box.\n\nInside: the Hargrove diamond, wrapped in a letter from Eleanor dated 1987.", choices: ["Read Eleanor's letter", "Take the diamond to the police"] },
    { text: "Eleanor's letter reveals everything — a tale of love, sacrifice, and a secret she carried for decades. The diamond was meant for her daughter, hidden away from a husband who would have sold it.\n\nAs you stand in the garden, you realize: sometimes the greatest mysteries aren't about crime at all.", choices: ["Return the diamond to Eleanor's daughter", "Donate it to the museum as Eleanor wished"] },
  ],
  'fantasy': [
    { text: "The forest speaks in whispers today. You've been walking the ancient path for hours when the trees part to reveal a clearing bathed in golden light. In its center stands a stone archway, covered in runes that pulse with a soft blue glow.\n\nA fox with silver fur sits at the base, watching you with knowing eyes. It speaks: \"Traveler, the Veil thins. Choose your path wisely.\"", choices: ["Step through the archway", "Speak with the fox", "Study the runes first"] },
    { text: "The runes tell a story older than the forest itself — of a realm between worlds where magic flows like water. The fox nods approvingly. \"Few take the time to read before they leap.\"\n\nThe archway shimmers, and through it you see two landscapes: a floating city of silver towers, and a deep valley filled with bioluminescent flowers.", choices: ["Enter the floating city", "Descend into the valley"] },
    { text: "The air tastes like starlight as you step through. Before you stretches a world of impossible beauty — rivers flowing upward, trees growing in spirals, and in the distance, a mountain that touches the sky.\n\nA figure approaches on the path. An old woman with kind eyes and a staff carved from living wood. \"Another seeker. The mountain calls to you, doesn't it?\"", choices: ["Ask about the mountain", "Ask who she is", "Continue on your own path"] },
    { text: "\"I am the Keeper of Ways,\" she says softly. \"The mountain holds the Heart of the Veil — the source of all magic in both our worlds. It grows weak. Someone must renew it, but the journey demands sacrifice.\"\n\nShe holds out two items: a compass that points to truth, and a lantern that reveals hidden paths.", choices: ["Take the compass", "Take the lantern", "Ask what the sacrifice is"] },
    { text: "The mountain path is treacherous but beautiful. At its peak, a crystal chamber opens before you. The Heart of the Veil floats at its center — a brilliant orb of pure light, flickering like a dying star.\n\nTo renew it, you must give something of yourself. A memory, a talent, or a year of your life.", choices: ["Give a cherished memory", "Give a year of your life"] },
    { text: "The Heart blazes to life, filling the chamber with warmth and light. The Veil strengthens, and you feel magic ripple outward across both worlds. Flowers bloom in the valley below. The floating city shines brighter.\n\nThe Keeper appears beside you, smiling. \"You have saved more than you know, traveler.\"", choices: ["Return home through the archway", "Stay and explore this world"] },
  ],
  'comedy': [
    { text: "Your alarm clock doesn't just ring this morning — it files a formal complaint. Literally. A tiny piece of paper shoots out of the speaker: \"NOTICE: Your snooze button abuse has been reported to the Bureau of Temporal Affairs.\"\n\nYour cat, Mr. Whiskers, is wearing a tiny business suit and reading the financial section of the newspaper.", choices: ["Address the alarm clock's complaint", "Ask Mr. Whiskers about the stock market", "Go back to sleep (risky)"] },
    { text: "Mr. Whiskers adjusts his tiny spectacles. \"The tuna futures are looking bearish, but I've diversified into yarn-based derivatives.\" He flips a page. \"Also, you're late for the meeting.\"\n\n\"What meeting?\" you ask.\n\n\"The one where all your appliances decide your fate. Kitchen. Five minutes. The toaster is leading the proceedings.\"", choices: ["Attend the appliance tribunal", "Negotiate with Mr. Whiskers as your lawyer"] },
    { text: "The kitchen is in full courtroom mode. The toaster, wearing a tiny judge's wig, bangs a butter knife as a gavel. The refrigerator serves as the jury box. The microwave is the court reporter, beeping dramatically.\n\n\"Order! Order!\" shouts the toaster. \"The defendant is charged with: excessive midnight snacking, improper loading of the dishwasher, and... one count of putting metal in the microwave.\"", choices: ["Plead guilty with an explanation", "Demand a trial by combat", "Object on procedural grounds"] },
    { text: "\"TRIAL BY COMBAT!\" roars the toaster, clearly thrilled. \"The challenger shall face... THE ROOMBA OF DOOM!\"\n\nFrom under the couch emerges the Roomba, but it's been modified. It has googly eyes, a tiny cape, and it's playing \"Eye of the Tiger\" through a bluetooth speaker taped to its top.\n\nMr. Whiskers hands you a mop. \"It's dangerous to go alone.\"", choices: ["Accept the mop and fight honorably", "Try to befriend the Roomba"] },
    { text: "You kneel before the Roomba and extend a hand. It stops, tilts quizzically, and bumps gently against your palm. \"Eye of the Tiger\" fades to a soft purr.\n\nThe kitchen erupts. \"This is UNPRECEDENTED!\" screams the toaster. The refrigerator gasps so hard its ice maker breaks. Mr. Whiskers slow-claps.\n\nThe Roomba looks up at you with its googly eyes. It has chosen you.", choices: ["Declare peace between humans and appliances", "Ride the Roomba into the sunset"] },
    { text: "You stand atop the Roomba, cape billowing from a conveniently placed fan, as it glides majestically through the apartment. Mr. Whiskers films the whole thing for his TikTok (he has 2 million followers).\n\nThe toaster tears up. \"Perhaps... we judged too harshly.\" The appliances bow. Peace is restored. Your alarm clock withdraws its complaint.\n\nMr. Whiskers whispers: \"Same time tomorrow?\"", choices: ["Absolutely", "Only if I get a cape too"] },
  ],
}

const PLACEHOLDER_ENDINGS = {
  'sci-fi': { title: "Star Bearer", text: "You return to Earth carrying knowledge that will reshape humanity's future. The Archivists' legacy lives on through you — a bridge between civilizations, a bearer of starlight." },
  'mystery': { title: "The Truth Keeper", text: "Some mysteries aren't meant to be solved — they're meant to be understood. Eleanor's secret is safe, the diamond found its rightful home, and you learned that the best detective work is done with heart." },
  'fantasy': { title: "Guardian of the Veil", text: "The worlds are safe, the magic renewed. Whether you returned home or stayed to explore, the Veil remembers your sacrifice. On quiet nights, you can still feel it — a warm pulse of gratitude from a realm between worlds." },
  'comedy': { title: "The Appliance Whisperer", text: "And so began the golden age of human-appliance relations. You became a legend — the one who tamed the Roomba, won the toaster's respect, and partnered with the most financially savvy cat in history. Your alarm clock now wakes you gently with jazz." },
}

export default function App() {
  const [screen, setScreen] = useState('genreSelect') // genreSelect | story | ending
  const [genre, setGenre] = useState(null)
  const [choiceIndex, setChoiceIndex] = useState(0)
  const [fadeClass, setFadeClass] = useState('fade-in')

  const transition = useCallback((callback) => {
    setFadeClass('fade-out')
    setTimeout(() => {
      callback()
      setFadeClass('fade-in')
    }, 300)
  }, [])

  const handleGenreSelect = useCallback((selectedGenre) => {
    transition(() => {
      setGenre(selectedGenre)
      setChoiceIndex(0)
      setScreen('story')
    })
  }, [transition])

  const handleChoice = useCallback(() => {
    const scenes = PLACEHOLDER_SCENES[genre]
    if (choiceIndex >= scenes.length - 1) {
      transition(() => setScreen('ending'))
    } else {
      transition(() => setChoiceIndex(i => i + 1))
    }
  }, [genre, choiceIndex, transition])

  const handleRestart = useCallback(() => {
    transition(() => {
      setScreen('genreSelect')
      setGenre(null)
      setChoiceIndex(0)
    })
  }, [transition])

  const currentScene = genre ? PLACEHOLDER_SCENES[genre]?.[choiceIndex] : null
  const ending = genre ? PLACEHOLDER_ENDINGS[genre] : null

  return (
    <div className="app">
      <header className="app-header">
        <h1>✨ AI Story Adventure</h1>
      </header>

      <main className={`app-main ${fadeClass}`}>
        {screen === 'genreSelect' && (
          <GenreSelect onSelect={handleGenreSelect} />
        )}

        {screen === 'story' && currentScene && (
          <>
            <ProgressBar current={choiceIndex + 1} total={TOTAL_CHOICES} />
            <StoryScene
              text={currentScene.text}
              choices={currentScene.choices}
              onChoice={handleChoice}
            />
          </>
        )}

        {screen === 'ending' && ending && (
          <Ending
            title={ending.title}
            text={ending.text}
            onRestart={handleRestart}
          />
        )}
      </main>
    </div>
  )
}
