export default function ParticipantFinalReport({ personalReport, leaderboard, participant, expandedRoundReport, setExpandedRoundReport }) {
  const mine = personalReport || leaderboard.find((entry) => entry.id === participant?.id);
  const stats = mine?.stats || {};

  return (
          <section className="participant-report-card personal-report">
            <div className="personal-report-heading"><div><p className="eyebrow">YOUR FINAL PERFORMANCE</p><h2>Personal Report</h2></div><div className="personal-rank">#{String(mine?.rank || "—").padStart(2, "0")}<small>FINAL RANK</small></div></div>
            <div className="personal-report-score"><strong>{Number(mine?.score || 0).toFixed(2)}</strong><span>POINTS</span></div>
            <div className="personal-report-grid">
              <div><small>ATTEMPTED</small><strong>{stats.attempted || 0}</strong></div><div><small>CORRECT</small><strong className="host-player-correct">{stats.correct || 0}</strong></div>
              <div><small>WRONG</small><strong className="host-player-wrong">{stats.wrong || 0}</strong></div><div><small>ACCURACY</small><strong>{stats.accuracy == null ? "N/A" : `${stats.accuracy.toFixed(1)}%`}</strong></div>
              <div><small>AVG RESPONSE</small><strong>{stats.avgResponseMs == null ? "—" : `${(stats.avgResponseMs / 1000).toFixed(2)}s`}</strong></div>
              <div><small>FASTEST CORRECT</small><strong>{stats.fastestCorrectMs == null ? "—" : `${(stats.fastestCorrectMs / 1000).toFixed(2)}s`}</strong></div>
              <div><small>SPEED BONUS</small><strong className="personal-bonus">+{Number(stats.speedBonus || 0).toFixed(2)}</strong></div><div><small>BEST STREAK</small><strong>{stats.bestStreak || 0} in a row</strong></div>
            </div>
            <button type="button" className="personal-round-toggle" onClick={() => setExpandedRoundReport((value) => !value)} aria-expanded={expandedRoundReport}>Round-wise performance <span>{expandedRoundReport ? "−" : "+"}</span></button>
            {expandedRoundReport && <div className="personal-round-list">{Object.entries(mine?.roundStats || {}).map(([roundNo, data]) => (
              <div className="personal-round-card" key={roundNo}>
                <div className="personal-round-title"><strong>Round {roundNo}</strong><b>{(Number(data.basePoints || 0) + Number(data.speedBonus || 0)).toFixed(2)} pts</b></div>
                <div className="personal-round-metrics"><span>{data.attempted || 0} attempted</span><span>{data.correct || 0} correct</span><span>{data.wrong || 0} wrong</span><span>{data.accuracy == null ? "N/A" : `${data.accuracy.toFixed(0)}% accuracy`}</span><span>Avg {data.avgResponseMs == null ? "—" : `${(data.avgResponseMs / 1000).toFixed(2)}s`}</span><span>Fastest {data.fastestCorrectMs == null ? "—" : `${(data.fastestCorrectMs / 1000).toFixed(2)}s`}</span><span>Bonus +{Number(data.speedBonus || 0).toFixed(2)}</span></div>
              </div>
            ))}</div>}
          </section>
  );
}
