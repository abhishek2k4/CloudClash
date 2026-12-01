import { Button, Input, Select, Textarea } from "../../../shared/ui";

export default function HostManualQuestionBuilder({ roomName, questions, setQuestions, updateQuestion, rounds, settings, error, onBack, saveManual, blankQuestion }) {
  const selectedCount = questions.filter((q) => q.selected).length;
  const allSelected = questions.length > 0 && selectedCount === questions.length;
  const ready = questions.length > 0 && questions.every((q) => q.text.trim() && q.options.every((o) => o.trim()));
  const completeCount = questions.filter((q) => q.text.trim() && q.options.every((o) => o.trim())).length;

  return (
    <main className="manual-builder-screen">
      <header className="manual-builder-topbar">
        <button className="manual-builder-brand" type="button" onClick={onBack}>
          <img src="/assets/cloudclash/branding/logo-mark.svg" alt="" />
          <span>CLOUD<span>CLASH</span></span>
        </button>
        <span className="manual-builder-topbar-label">QUESTION AUTHORING</span>
      </header>

      <div className="manual-builder-content">
        <button className="manual-builder-back" type="button" onClick={onBack}>← Back to authoring method</button>
        <section className="manual-builder-heading">
          <p className="manual-builder-eyebrow">STEP 03 · MANUAL COMPOSER</p>
          <div className="manual-builder-title-row">
            <div>
              <h1>Add questions <span>one by one.</span></h1>
              <p>Build your question bank, choose the correct answer, and assign each question to a round.</p>
            <p className="manual-builder-room-name">{roomName}</p>
            </div>
            <div className="manual-builder-count"><strong>{questions.length.toString().padStart(2, "0")}</strong><span>QUESTIONS</span></div>
          </div>
        </section>

        <div className="manual-builder-toolbar">
          <label className="manual-builder-select-all">
            <input type="checkbox" checked={allSelected}
              onChange={(e) => setQuestions((current) => current.map((q) => ({ ...q, selected: e.target.checked })))}/>
            <span>Select all questions</span>
            {selectedCount > 0 && <small>{selectedCount} selected</small>}
          </label>
          <div className="manual-builder-bulk-actions">
            <Button variant="secondary" size="sm" disabled={!selectedCount}
              onClick={() => setQuestions((current) => [...current, ...current.filter((q) => q.selected).map((q) => ({ ...q, id: crypto.randomUUID(), selected: false }))])}>Duplicate</Button>
            <Button variant="danger" size="sm" disabled={!selectedCount}
              onClick={() => setQuestions((current) => current.filter((q) => !q.selected))}>Delete selected</Button>
          </div>
        </div>

        {questions.length === 0 && <div className="manual-builder-empty">
          <span className="manual-builder-empty-mark">＋</span><h2>Your question bank starts here</h2>
          <p>Add your first question, then fill in four answer options and mark the correct one.</p>
          <Button onClick={() => setQuestions((current) => [...current, blankQuestion(1)])}>Add first question</Button>
        </div>}

        <div className="manual-builder-question-list">
          {questions.map((q, i) => {
            const qid = `manual-question-${q.id}`;
            return <section className="manual-question-card" key={q.id}>
              <div className="manual-question-card-head">
                <label className="manual-question-select">
                  <input type="checkbox" checked={!!q.selected} onChange={(e) => updateQuestion(i, { selected: e.target.checked })}/>
                  <span>Q{String(i + 1).padStart(2, "0")}</span>
                </label>
                <div className="manual-question-meta">
                  <span>ROUND {String(q.round).padStart(2, "0")}</span><span>{settings.roundSeconds[q.round] || 20}s</span><span>{settings.marks[q.round] || 5} PTS</span>
                </div>
                <div className="manual-question-actions">
                  <Button variant="secondary" size="sm" disabled={i === 0} aria-label={`Move question ${i + 1} up`}
                    onClick={() => setQuestions((current) => { const next = [...current]; [next[i - 1], next[i]] = [next[i], next[i - 1]]; return next; })}>↑</Button>
                  <Button variant="danger" size="sm" onClick={() => setQuestions((current) => current.filter((_, j) => j !== i))}>Remove</Button>
                </div>
              </div>
              <div className="manual-question-card-body">
                <div className="manual-question-fields">
                  <div className="manual-builder-field">
                    <label htmlFor={`${qid}-prompt`}>QUESTION</label>
                    <Textarea id={`${qid}-prompt`} rows={3} placeholder="Write your question here..." value={q.text}
                      onChange={(e) => updateQuestion(i, { text: e.target.value })}/>
                  </div>
                  <div className="manual-builder-field manual-round-field">
                    <label htmlFor={`${qid}-round`}>ASSIGN ROUND</label>
                    <Select id={`${qid}-round`} value={q.round} onChange={(e) => updateQuestion(i, { round: Number(e.target.value) })}>
                      {Array.from({ length: rounds }, (_, j) => j + 1).map((n) => <option key={n} value={n}>Round {n}</option>)}
                    </Select>
                  </div>
                </div>
                <div className="manual-builder-field">
                  <div className="manual-options-heading"><label>ANSWER OPTIONS</label><span>Tap a letter to mark the correct answer</span></div>
                  <div className="manual-question-options">
                    {q.options.map((option, j) => {
                      const letter = String.fromCharCode(65 + j), correct = q.correctOption === j;
                      return <div className={`manual-question-option ${correct ? "is-correct" : ""}`} key={j}>
                        <button type="button" className="manual-option-key" aria-label={`Mark option ${letter} as correct`} aria-pressed={correct}
                          onClick={() => updateQuestion(i, { correctOption: j })}>{letter}</button>
                        <Input aria-label={`Option ${letter}`} placeholder={`Enter option ${letter}`} value={option}
                          onChange={(e) => updateQuestion(i, { options: q.options.map((v, k) => k === j ? e.target.value : v) })}/>
                        {correct && <span className="manual-correct-label">CORRECT</span>}
                      </div>;
                    })}
                  </div>
                </div>
                <div className="manual-builder-field manual-explanation-field">
                  <label htmlFor={`${qid}-explanation`}>EXPLANATION <span>OPTIONAL</span></label>
                  <Textarea id={`${qid}-explanation`} rows={2} placeholder="Explain why this answer is correct..." value={q.explanation}
                    onChange={(e) => updateQuestion(i, { explanation: e.target.value })}/>
                </div>
              </div>
            </section>;
          })}
        </div>
        <Button className="manual-builder-add-question" variant="secondary" full
          onClick={() => setQuestions((current) => [...current, blankQuestion(1)])}><span aria-hidden="true">＋</span> Add another question</Button>
        {error && <div className="error-banner manual-builder-error">{error}</div>}
      </div>

      <footer className="manual-builder-footer">
        <div className="manual-builder-footer-inner">
          <div><strong>{questions.length} QUESTIONS</strong><span>{rounds} ROUNDS · {completeCount} COMPLETE</span></div>
          <Button disabled={!ready} onClick={saveManual}>Save questions & continue →</Button>
        </div>
      </footer>
    </main>
  );
}
