export default function HostAdvancedConfig({ settings, rounds, activeConfigRound, setActiveConfigRound, requestHome, connected, roomCode, addRound, removeRound, setValue, setSettings, error, status, onBack, saveAdvancedConfig }) {
  const currentSeconds = settings.roundSeconds[activeConfigRound] ?? 20;
  const currentMarks = settings.marks[activeConfigRound] ?? 10;
  const bestCase = currentMarks * (1 + (settings.speedBonusPercent ?? 10) / 100);
  const activeRoundLabel = `Round ${String(activeConfigRound).padStart(2, "0")}`;

  return (
      <main className="host-config-screen">
        <header className="host-config-topbar">
          <button className="host-config-brand" type="button" onClick={requestHome} aria-label="Back to CloudClash home">
            <img src="/assets/cloudclash/branding/logo-mark.svg" alt="" />
            <span>CLOUD<span>CLASH</span></span>
          </button>
          <div className="host-config-topbar-meta">
            <span className="host-config-status"><i /> HOST CONTROL ROOM</span>
            <span className="host-config-state">{status === "waiting" ? "CONFIGURING" : status.toUpperCase()}</span>
          </div>
        </header>

        <div className="host-config-content">
          <button className="host-config-back" type="button" onClick={onBack}>← Back to Host Dashboard</button>
          <header className="host-config-heading">
            <p className="eyebrow">HOST CONTROL ROOM · ADVANCED SETTINGS</p>
            <h1>Configure your quiz<span>.</span></h1>
            <p>Fine-tune round timing, scoring and optional elimination before the quiz begins.</p>
          </header>

          <section className="host-config-metrics" aria-label="Current configuration summary">
            <article><span>Total Rounds</span><strong>{String(rounds).padStart(2, "0")}</strong></article>
            <article><span>Active Timer</span><strong>{currentSeconds}s / Q</strong></article>
            <article><span>Active Weight</span><strong>{currentMarks} PTS</strong></article>
          </section>

          <div className="host-config-layout">
            <section className="host-config-editor">
              <div className="host-config-round-tabs" aria-label="Select round to configure">
                {Array.from({ length: rounds }, (_, i) => i + 1).map((n) => (
                  <button type="button" key={n} className={activeConfigRound === n ? "active" : ""}
                    aria-pressed={activeConfigRound === n} onClick={() => setActiveConfigRound(n)}>
                    R{String(n).padStart(2, "0")}
                  </button>
                ))}
                <button type="button" className="add-round" onClick={addRound} disabled={rounds >= 10}>
                  + Add Round
                </button>
              </div>

              <div className="host-config-section-heading">
                <div><p className="eyebrow">{activeRoundLabel} PARAMETERS</p><h2>Timing &amp; Scoring Rules</h2></div>
                {rounds > 1 && <button type="button" className="host-config-remove" disabled={activeConfigRound !== rounds} title={activeConfigRound !== rounds ? "Select the last round to remove it" : "Remove the last round"} onClick={() => removeRound(activeConfigRound)}>Remove</button>}
              </div>

              <div className="host-config-controls">
                <div className="host-config-field">
                  <label htmlFor="config-seconds">Seconds per question</label>
                  <div className="host-config-stepper">
                    <button type="button" aria-label="Decrease timer by 5 seconds" onClick={() => setValue("roundSeconds", activeConfigRound, Math.max(5, currentSeconds - 5))}>-5</button>
                    <input id="config-seconds" type="number" min="5" max="300" value={currentSeconds}
                      onChange={(e) => setValue("roundSeconds", activeConfigRound, e.target.value)} />
                    <button type="button" aria-label="Increase timer by 5 seconds" onClick={() => setValue("roundSeconds", activeConfigRound, Math.min(300, currentSeconds + 5))}>+5</button>
                  </div>
                  <div className="host-config-presets">
                    {[10, 15, 25, 45].map((sec) => <button type="button" key={sec}
                      className={currentSeconds === sec ? "active" : ""} onClick={() => setValue("roundSeconds", activeConfigRound, sec)}>{sec}s</button>)}
                  </div>
                </div>

                <div className="host-config-field">
                  <label htmlFor="config-marks">Points per correct answer</label>
                  <div className="host-config-stepper">
                    <button type="button" aria-label="Decrease points by 5" onClick={() => setValue("marks", activeConfigRound, Math.max(1, currentMarks - 5))}>-5</button>
                    <input id="config-marks" type="number" min="1" max="100" value={currentMarks}
                      onChange={(e) => setValue("marks", activeConfigRound, e.target.value)} />
                    <button type="button" aria-label="Increase points by 5" onClick={() => setValue("marks", activeConfigRound, Math.min(100, currentMarks + 5))}>+5</button>
                  </div>
                  <div className="host-config-presets">
                    {[5, 10, 25, 50].map((pt) => <button type="button" key={pt}
                      className={currentMarks === pt ? "active" : ""} onClick={() => setValue("marks", activeConfigRound, pt)}>{pt} pts</button>)}
                  </div>
                </div>
              </div>

              <label className="host-config-elimination">
                <span><strong>Enable participant elimination</strong><small>Optional. When disabled, every participant advances through all rounds.</small></span>
                <input type="checkbox" checked={!!settings.eliminationEnabled}
                  onChange={(e) => setSettings((current) => ({ ...current, eliminationEnabled: e.target.checked }))} />
                <i aria-hidden="true" />
              </label>

              <div className="host-config-advance">
                <span className="host-config-chip">{activeConfigRound === rounds ? "FINAL ROUND" : "ROUND ADVANCE"}</span>
                {settings.eliminationEnabled && activeConfigRound < rounds ? (
                  <div className="host-config-keep">
                    <label htmlFor="advance-count-input">Participants to keep after this round</label>
                    <input id="advance-count-input" type="number" min="0" max="500" step="1"
                      value={settings.advanceCounts?.[activeConfigRound] ?? 0}
                      onChange={(e) => setSettings((current) => ({ ...current, advanceCounts: { ...current.advanceCounts, [activeConfigRound]: Math.min(500, Math.max(0, Math.floor(Number(e.target.value) || 0))) } }))} />
                    <small>Set 0 to let everyone advance. Tied players at the cutoff are all kept.</small>
                  </div>
                ) : <p>{activeConfigRound === rounds ? "All remaining participants compete. No elimination." : "All participants advance to the next round."}</p>}
              </div>

              <div className="host-config-speed">
                <label htmlFor="speed-bonus-input">Maximum speed bonus (%)</label>
                <div className="host-config-speed-row">
                  <input id="speed-bonus-input" type="number" min="0" max="50" step="1"
                    value={settings.speedBonusPercent ?? 10}
                    onChange={(e) => setSettings((current) => ({ ...current, speedBonusPercent: Math.min(50, Math.max(0, Number(e.target.value) || 0)) }))} />
                  <input aria-label="Maximum speed bonus percentage" type="range" min="0" max="50" step="1"
                    value={settings.speedBonusPercent ?? 10}
                    onChange={(e) => setSettings((current) => ({ ...current, speedBonusPercent: Number(e.target.value) }))} />
                </div>
                <p>Correct answers earn up to this extra percentage for answering quickly. The bonus decreases linearly until the timer ends.</p>
              </div>
            </section>

            <aside className="host-config-preview">
              <p className="eyebrow">LIVE PREVIEW</p>
              <div className="host-config-preview-title"><h2>Round Overview</h2><span>{rounds} Rounds</span></div>
              <div className="host-config-round-list">
                {Array.from({ length: rounds }, (_, i) => i + 1).map((n) => (
                  <button type="button" key={n} className={activeConfigRound === n ? "active" : ""}
                    onClick={() => setActiveConfigRound(n)}>
                    <span><strong>Round {String(n).padStart(2, "0")}</strong><small>{settings.roundSeconds[n] ?? 20}s timer · {settings.marks[n] ?? 10} pts/Q{n < rounds && settings.eliminationEnabled ? ` · keep top ${settings.advanceCounts?.[n] || "all"}` : ""}</small></span>
                    {activeConfigRound === n && <b>EDITING</b>}
                  </button>
                ))}
              </div>
              <div className="host-config-best-case">
                <span>BEST CASE PER QUESTION · ROUND {String(activeConfigRound).padStart(2, "0")}</span>
                <strong>{bestCase.toFixed(1)} pts</strong>
                <p>{currentMarks} base + up to {(bestCase - currentMarks).toFixed(1)} for a fast correct answer.</p>
              </div>
              <button type="button" className="host-config-save" disabled={!connected || !roomCode} onClick={saveAdvancedConfig}>
                Save Advanced Configuration →
              </button>
              {error && <div className="error-banner">{error}</div>}
            </aside>
          </div>
        </div>
      </main>
  );
}
