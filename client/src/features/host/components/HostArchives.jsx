export default function HostArchives({
  archives,
  archivesLoading,
  archivesError,
  expandedArchiveId,
  setExpandedArchiveId
}) {
  return (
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
  );
}
