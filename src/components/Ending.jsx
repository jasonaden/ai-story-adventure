export default function Ending({ title, text, onRestart }) {
  return (
    <div className="ending">
      <div className="ending-badge">🏆 Your Ending</div>
      <h2 className="ending-title">{title}</h2>
      <div className="ending-text">
        <p>{text}</p>
      </div>
      <button className="restart-btn" onClick={onRestart}>
        ✨ Play Again
      </button>
    </div>
  )
}
