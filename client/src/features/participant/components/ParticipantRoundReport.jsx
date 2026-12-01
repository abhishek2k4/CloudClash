export default function ParticipantRoundReport({ personalRoundReport, round, eliminated }) {
  return (
        <section className="participant-report-card personal-report finished-personal-report">
          <p className="eyebrow">ROUND {String(personalRoundReport?.round || round).padStart(2, "0")} COMPLETE</p>
          <h2>{eliminated ? "Your run is complete" : "Your round report"}</h2>
          {personalRoundReport?.report ? (
            <>
              <div className="personal-report-score"><strong>{Number(personalRoundReport.roundScore || 0).toFixed(2)}</strong><span>ROUND POINTS</span></div>
              <div className="personal-report-grid">
                <div><small>ATTEMPTED</small><strong>{personalRoundReport.report.attempted || 0}</strong></div>
                <div><small>CORRECT</small><strong className="host-player-correct">{personalRoundReport.report.correct || 0}</strong></div>
                <div><small>WRONG</small><strong className="host-player-wrong">{personalRoundReport.report.wrong || 0}</strong></div>
                <div><small>ACCURACY</small><strong>{personalRoundReport.report.accuracy == null ? "N/A" : `${personalRoundReport.report.accuracy.toFixed(1)}%`}</strong></div>
                <div><small>AVG RESPONSE</small><strong>{personalRoundReport.report.avgResponseMs == null ? "—" : `${(personalRoundReport.report.avgResponseMs / 1000).toFixed(2)}s`}</strong></div>
                <div><small>FASTEST CORRECT</small><strong>{personalRoundReport.report.fastestCorrectMs == null ? "—" : `${(personalRoundReport.report.fastestCorrectMs / 1000).toFixed(2)}s`}</strong></div>
                <div><small>SPEED BONUS</small><strong className="personal-bonus">+{Number(personalRoundReport.report.speedBonus || 0).toFixed(2)}</strong></div>
                <div><small>BEST STREAK</small><strong>{personalRoundReport.report.bestStreak || 0} in a row</strong></div>
              </div>
            </>
          ) : <p className="muted">No answers were recorded for this round.</p>}
          <p className="muted participant-round-report-note">{eliminated ? "Your competition has ended. Your completed-round stats are saved." : "Stand by. The host will start the next round shortly."}</p>
        </section>
  );
}
