import getInitials from "../../../shared/utils/getInitials";

export default function HostLeaderboard({ status, resultsRevealed, leaderboard, leaderboardView, setLeaderboardView, rounds, leaderboardRound, setLeaderboardRound, counts, expandedPlayerId, setExpandedPlayerId }) {
  return (
        <section className="surface-card host-leaderboard host-control-leaderboard">
          <div className="section-header host-leaderboard-heading">
            <div><p className="eyebrow">TELEMETRY STANDINGS</p><h2>{status === "finished" ? "Final Leaderboard" : "Current Leaderboard"}</h2></div>
            <div className="leaderboard-view-controls">
              <button type="button" className={leaderboardView === "overall" ? "round-tab active" : "round-tab"} onClick={() => setLeaderboardView("overall")}>Overall</button>
              <button type="button" className={leaderboardView === "round" ? "round-tab active" : "round-tab"} onClick={() => setLeaderboardView("round")}>Round-wise</button>
              {leaderboardView === "round" && <select className="input-control leaderboard-round-select" value={leaderboardRound} onChange={(e) => setLeaderboardRound(Number(e.target.value))}>{Array.from({ length: rounds }, (_, i) => <option key={i + 1} value={i + 1}>Round {i + 1}</option>)}</select>}
            </div>
          </div>
          <div className="leaderboard-column-head"><span>PLAYER</span><span>ATTEMPTED</span><span>CORRECT</span><span>WRONG</span><span>SCORE</span></div>
          <div className="host-leaderboard-list">
            {leaderboard.map((p) => {
              const stats = leaderboardView === "round" ? (p.roundStats?.[leaderboardRound] || {}) : (p.stats || {});
              const questionTotal = leaderboardView === "round" ? Number(counts[leaderboardRound] || 0) : Object.values(counts).reduce((sum, n) => sum + Number(n || 0), 0);
              const expanded = expandedPlayerId === p.id;
              const accuracy = Number(stats.accuracy || 0);
              const displayScore = leaderboardView === "round" ? Number(stats.basePoints || 0) + Number(stats.speedBonus || 0) : Number(p.score || 0);
              return (
                <article className={`host-player-card ${expanded ? "expanded" : ""} ${p.eliminated ? "is-eliminated" : ""}`} key={p.id}>
                  <button type="button" className="host-player-summary" onClick={() => setExpandedPlayerId(expanded ? null : p.id)} aria-expanded={expanded}>
                    <span className="host-player-identity"><span className="host-player-rank">#{String(p.rank).padStart(2, "0")}</span><span className="avatar-monogram">{getInitials(p.name)}</span><span className="host-player-name">{p.rank === 1 ? "👑 " : ""}{p.name}{p.left ? <small>LEFT</small> : p.eliminated ? <small>ELIMINATED</small> : null}</span></span>
                    <span className="host-player-attempted">{stats.attempted || 0}/{questionTotal}</span><span className="host-player-correct">{stats.correct || 0} ✓</span><span className="host-player-wrong">{stats.wrong || 0} ✕</span>
                    <span className="host-player-score">{displayScore.toFixed(2)} <small>pts</small><span className={`expand-chevron ${expanded ? "open" : ""}`}>⌄</span></span>
                  </button>
                  {expanded && <div className="host-player-details">
                    <div className="host-accuracy-line"><span>ACCURACY RATE: <strong>{stats.accuracy == null ? "N/A" : `${accuracy.toFixed(0)}%`}</strong></span><span>BASE: <strong>{Number(stats.basePoints || 0).toFixed(2)} pts</strong> + SPEED BONUS: <strong className="host-player-correct">+{Number(stats.speedBonus || 0).toFixed(2)} pts</strong></span></div>
                    <div className="host-accuracy-track"><span style={{ width: `${accuracy}%` }} /><i style={{ width: `${stats.attempted ? (stats.wrong / stats.attempted) * 100 : 0}%` }} /></div>
                    <div className="host-player-stat-grid">
                      <div><small>ATTEMPTED</small><strong>{stats.attempted || 0} of {questionTotal} Qs</strong></div>
                      <div><small>CORRECT / WRONG</small><strong><em>{stats.correct || 0} Correct</em> / <b>{stats.wrong || 0} Wrong</b></strong></div>
                      <div><small>AVG RESPONSE</small><strong>{stats.avgResponseMs == null ? "—" : `${(stats.avgResponseMs / 1000).toFixed(2)}s / Q`}</strong></div>
                      <div><small>BEST STREAK</small><strong className="host-streak">{stats.bestStreak || 0} in a row</strong></div>
                    </div>
                    {leaderboardView === "overall" && <div className="host-round-breakdown">{Object.entries(p.roundStats || {}).map(([roundNo, data]) => <span key={roundNo}>R{roundNo}: {data.correct || 0}/{data.attempted || 0} correct · {Number(data.speedBonus || 0).toFixed(2)} bonus</span>)}</div>}
                  </div>}
                </article>
              );
            })}
            {!leaderboard.length && <p className="muted">No participant scores yet.</p>}
          </div>
        </section>
      )}

  );
}
