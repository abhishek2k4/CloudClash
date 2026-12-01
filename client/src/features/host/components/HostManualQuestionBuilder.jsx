export default function HostManualQuestionBuilder({ roomName, questions, setQuestions, updateQuestion, rounds, settings, error, onBack, saveManual, blankQuestion }) {
  return (
      <main className="app-shell">
        <button className="back-link" onClick={onBack}>
          ← Back to Authoring Method
        </button>

        <div className="dashboard-head">
          <div>
            <p className="eyebrow">STEP 03 · MANUAL COMPOSER</p>
            <h1>{roomName}</h1>
          </div>
          <span className="status-chip">
            {questions.length} Question{questions.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="builder-toolbar">
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: "0.85rem" }}>
            <input
              type="checkbox"
              checked={questions.length > 0 && questions.every((q) => q.selected)}
              onChange={(e) =>
                setQuestions((qs) => qs.map((q) => ({ ...q, selected: e.target.checked })))
              }
            />
            Select All
          </label>
          <div className="button-group">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!questions.some((q) => q.selected)}
              onClick={() =>
                setQuestions((qs) => [
                  ...qs,
                  ...qs
                    .filter((q) => q.selected)
                    .map((q) => ({ ...q, id: crypto.randomUUID(), selected: false }))
                ])
              }
            >
              Duplicate Selected
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              disabled={!questions.some((q) => q.selected)}
              onClick={() => setQuestions((qs) => qs.filter((q) => !q.selected))}
            >
              Delete Selected
            </button>
          </div>
        </div>

        {questions.map((q, i) => (
          <section className="builder-card" key={q.id}>
            <div className="builder-card-top">
              <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: "0.85rem" }}>
                <input
                  type="checkbox"
                  checked={!!q.selected}
                  onChange={(e) => updateQuestion(i, { selected: e.target.checked })}
                />
                <span className="mono">Q{String(i + 1).padStart(2, "0")}</span>
              </label>
              <span className="builder-badge">Round {q.round}</span>
              <span className="builder-badge">{settings.roundSeconds[q.round] || 20}s</span>
              <span className="builder-badge">{settings.marks[q.round] || 5} pts</span>
              <div style={{ flex: 1 }} />
              <div className="button-group">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={i === 0}
                  onClick={() =>
                    setQuestions((qs) => {
                      const a = [...qs];
                      [a[i - 1], a[i]] = [a[i], a[i - 1]];
                      return a;
                    })
                  }
                >
                  Up
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => setQuestions((qs) => qs.filter((_, j) => j !== i))}
                >
                  Remove
                </button>
              </div>
            </div>

            <div className="builder-card-body">
              <div className="builder-row-grid">
                <div className="field-group">
                  <label className="field-label">Question Prompt</label>
                  <textarea
                    rows="2"
                    className="textarea-control"
                    placeholder="Enter question text..."
                    value={q.text}
                    onChange={(e) => updateQuestion(i, { text: e.target.value })}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Assign Round</label>
                  <select
                    className="select-control"
                    value={q.round}
                    onChange={(e) => updateQuestion(i, { round: Number(e.target.value) })}
                  >
                    {Array.from({ length: rounds }, (_, j) => j + 1).map((n) => (
                      <option value={n} key={n}>
                        Round {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Answer Options (Click letter to mark correct)</label>
                <div className="builder-options-grid">
                  {q.options.map((option, j) => (
                    <div
                      className={`builder-option-item ${q.correctOption === j ? "is-correct" : ""}`}
                      key={j}
                    >
                      <button
                        type="button"
                        className="correct-btn"
                        onClick={() => updateQuestion(i, { correctOption: j })}
                      >
                        {String.fromCharCode(65 + j)}
                      </button>
                      <input
                        placeholder={`Option ${String.fromCharCode(65 + j)}`}
                        value={option}
                        onChange={(e) =>
                          updateQuestion(i, {
                            options: q.options.map((v, k) => (k === j ? e.target.value : v))
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Explanation (Optional)</label>
                <textarea
                  rows="2"
                  className="textarea-control"
                  placeholder="Clarify why the selected option is correct..."
                  value={q.explanation}
                  onChange={(e) => updateQuestion(i, { explanation: e.target.value })}
                />
              </div>
            </div>
          </section>
        ))}

        <button
          type="button"
          className="add-question-dashed"
          onClick={() => setQuestions((qs) => [...qs, blankQuestion(1)])}
        >
          + ADD NEW QUESTION
        </button>

        {error && <div className="error-banner">{error}</div>}

        <div className="sticky-footer">
          <div className="sticky-footer-inner">
            <span className="mono muted">
              {questions.length} QUESTIONS · {rounds} ROUNDS
            </span>
            <button
              type="button"
              className="btn btn-primary"
              disabled={
                !questions.length ||
                questions.some((q) => !q.text.trim() || q.options.some((o) => !o.trim()))
              }
              onClick={saveManual}
            >
              Save Questions & Continue →
            </button>
          </div>
        </div>
      </main>
  );
}
