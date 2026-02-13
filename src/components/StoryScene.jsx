export default function StoryScene({ text, choices, onChoice }) {
  return (
    <div className="story-scene">
      <div className="story-text">
        {text.split('\n\n').map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="story-divider">─── ✦ ───</div>
      <div className="choice-list">
        {choices.map((choice, i) => (
          <button key={i} className="choice-btn" onClick={() => onChoice(i)}>
            <span className="choice-label">{String.fromCharCode(65 + i)}</span>
            {choice}
          </button>
        ))}
      </div>
    </div>
  )
}
