const GENRES = [
  { id: 'sci-fi', emoji: '🚀', name: 'Sci-Fi', desc: 'Space exploration, alien encounters, time travel' },
  { id: 'mystery', emoji: '🔍', name: 'Mystery', desc: 'Detective work, clues, plot twists' },
  { id: 'fantasy', emoji: '⚔️', name: 'Fantasy', desc: 'Magic, quests, mythical creatures' },
  { id: 'comedy', emoji: '😂', name: 'Comedy', desc: 'Absurd situations, witty dialogue, unexpected twists' },
]

export default function GenreSelect({ onSelect }) {
  return (
    <div className="genre-select">
      <h2>Choose Your Genre</h2>
      <p className="genre-subtitle">Each genre offers a unique AI-generated story shaped by your choices.</p>
      <div className="genre-grid">
        {GENRES.map(g => (
          <button key={g.id} className="genre-card" onClick={() => onSelect(g.id)}>
            <span className="genre-emoji">{g.emoji}</span>
            <span className="genre-name">{g.name}</span>
            <span className="genre-desc">{g.desc}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
