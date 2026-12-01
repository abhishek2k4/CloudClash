export default function ParticipantQuestionView({ question, timerState, progressPct, seconds, selected, submitted, result, selectOption }) {
  return (
        <section className="participant-live-content">
          <h1 className="participant-live-title">Stay <span>Sharp.</span></h1>
          <div className="arena-card participant-question-card">
          <div className="timer-track">
            <div className={`timer-fill ${timerState}`} style={{ width: `${progressPct}%` }} />
          </div>

          <div className="question-hud">
            <span className="hud-badge">
              ROUND {String(question.round).padStart(2, "0")} · Q{question.questionNumber}/
              {question.totalQuestions} · {question.marks} PTS
            </span>
            <span className={`timer-readout ${timerState}`}>{seconds}s</span>
          </div>

          <h2 className="question-prompt">{question.text}</h2>

          <div className="options-grid">
            {question.options.map((o, i) => {
              const isSelected = selected === i;
              const isRevealed = result?.correctOption !== undefined;
              const isCorrect = isRevealed && result.correctOption === i;
              const isIncorrectSelection = isRevealed && isSelected && !isCorrect;
              const tileClass = [
                "option-tile",
                !isRevealed && isSelected ? "selected" : "",
                isRevealed && isSelected ? "locked" : "",
                isCorrect ? "correct-answer" : "",
                isIncorrectSelection ? "incorrect-answer" : ""
              ].filter(Boolean).join(" ");
              return (
                <button
                  type="button"
                  key={i}
                  className={tileClass}
                  disabled={submitted || seconds === 0 || isRevealed}
                  onClick={() => selectOption(i)}
                >
                  <span className="option-key">{String.fromCharCode(65 + i)}</span>
                  <span className="option-text">{o}</span>
                  {isRevealed && isCorrect && <span className="option-feedback" aria-label="Correct answer">✓</span>}
                  {isRevealed && isIncorrectSelection && <span className="option-feedback" aria-label="Your answer was incorrect">✕</span>}
                </button>
              );
            })}
          </div>

          {selected !== null && !submitted && !result && (
            <div className="selection-notice">Option {String.fromCharCode(65 + selected)} selected. You can change it until the timer ends.</div>
          )}
          {result?.correctOption !== undefined && result.explanation && (
            <div className="surface-card" style={{ marginTop: 14 }}>
              <p className="eyebrow">EXPLANATION</p>
              <p className="muted">{result.explanation}</p>
            </div>
          )}
          </div>
        </section>
  );
}
