export default function HostRoomSetup({
  requestHome,
  roomName,
  setRoomName,
  rounds,
  setRounds,
  setActiveConfigRound,
  setSettings,
  error,
  connected,
  create,
  archives,
  archivesLoading,
  archivesError,
  expandedArchiveId,
  setExpandedArchiveId
}) {
return (
      <main className="host-setup-screen">
        <div className="host-flow-topbar">
          <button className="host-flow-back" onClick={requestHome}>← Back to Home</button>
          <a className="host-flow-brand" href="/" aria-label="CloudClash home" onClick={(event) => { event.preventDefault(); requestHome(); }}>
            <img src="/assets/cloudclash/branding/logo-mark.svg" alt="" />
            <span>CLOUD<span>CLASH</span></span>
          </a>
        </div>
        <div className="host-setup-content">
        <header className="host-flow-heading">
          <p className="host-flow-step">STEP 01 · ROOM SETUP</p>
          <h1>Create your <span>quiz.</span></h1>
          <p>Set up the room first. You can configure quiz rules from the host dashboard after creating it.</p>
        </header>
        <section className="host-flow-card host-room-form">
          <div className="field-group">
            <label className="field-label" htmlFor="room-name-input">Room Title</label>
            <input id="room-name-input" className="input-control" autoFocus maxLength={60}
              placeholder="e.g. CLOUD CLASH FINALS" value={roomName}
              onChange={(e) => setRoomName(e.target.value)} />
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="round-count-input">Number of Rounds</label>
            <select id="round-count-input" className="select-control" value={rounds}
              onChange={(e) => {
                const next = Number(e.target.value);
                setRounds(next);
                setActiveConfigRound((current) => Math.min(current, next));
                setSettings((current) => {
                  const roundSeconds = { ...current.roundSeconds };
                  const marks = { ...current.marks };
                  for (let n = 1; n <= next; n++) {
                    roundSeconds[n] ??= 20;
                    marks[n] ??= 10;
                  }
                  return { ...current, roundSeconds, marks };
                });
              }}>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} rounds</option>)}
            </select>
          </div>
          <p className="muted" style={{ fontSize: "0.82rem" }}>Round timers, scoring, speed bonuses and optional elimination can be adjusted later from the host dashboard.</p>
          {error && <div className="error-banner">{error}</div>}
          <button
            type="button"
            className="btn btn-primary btn-full"
            style={{ marginTop: 18 }}
            disabled={!connected || !roomName.trim()}
            onClick={create}
          >
            Create Room & Continue →
          </button>
        </section>

        <section className="host-flow-card host-history-card">
          <div className="host-history-heading">
            <div><p className="host-flow-step">YOUR HISTORY</p><h2>Previous quizzes</h2></div>
            <span className="host-history-count">{archives.length}/5 SAVED</span>
          </div>
          {archivesLoading && <p className="muted">Loading your quiz archives...</p>}
          {archivesError && <div className="error-banner">{archivesError}</div>}
          {!archivesLoading && !archivesError && archives.length === 0 && <p className="muted">Completed quizzes will appear here. Your five most recent quizzes are kept automatically.</p>}
          <div className="standings-list">
            {archives.map((archive) => {
              const expanded = expandedArchiveId === archive.id;
              const board = Array.isArray(archive.leaderboard) ? archive.leaderboard : [];
              return (
                <article key={archive.id} className="host-archive-item">
                  <button type="button" onClick={() => setExpandedArchiveId(expanded ? null : archive.id)} aria-expanded={expanded}
                    className="host-archive-toggle">
                    <span><strong>{archive.room_name || "Untitled quiz"}</strong><span className="muted" style={{ display: "block", fontSize: "0.78rem", marginTop: 4 }}>{new Date(archive.completed_at).toLocaleDateString()} · {archive.rounds} rounds · {archive.participant_count} players</span></span>
                    <span className="host-archive-expand">{expanded ? "−" : "+"}</span>
                  </button>
                  {expanded && <div style={{ marginTop: 12 }}>
                    {board.length ? board.map((player) => (
                      <div key={player.id} className="standing-row" style={{ padding: "7px 0" }}>
                        <span><strong>#{player.rank}</strong> {player.name}{player.eliminated ? " · Eliminated" : ""}</span>
                        <span className="standing-score">{Number(player.score || 0).toFixed(2)} pts</span>
                      </div>
                    )) : <p className="muted">No leaderboard was recorded for this quiz.</p>}
                  </div>}
                </article>
              );
            })}
          </div>
        </section>
        </div>
      </main>
    );
}
