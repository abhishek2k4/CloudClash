import { Button } from "../../../shared/ui";

export default function HostRoundBreak({ round, settings, roundElimination, eliminationsConfirmed, rounds, action }) {
  return (
        <section className="surface-card host-round-break-card">
          <p className="eyebrow">ROUND {String(round).padStart(2, "0")} COMPLETE</p>
          <h2>Interim Standings Locked</h2>
          <p className="muted" style={{ margin: "6px 0 18px" }}>
            {settings.eliminationEnabled
              ? "Review the current rankings below before advancing the room."
              : "Elimination is disabled. All participants will advance to the next round."}
          </p>
          {roundElimination?.eliminatedCandidates?.length > 0 && !eliminationsConfirmed && (
            <div className="surface-card" style={{ margin: "14px 0", padding: 14 }}>
              <p className="eyebrow">ELIMINATION REVIEW</p>
              <h3 style={{ marginBottom: 6 }}>Keep top {roundElimination.keepCount}</h3>
              <p className="muted" style={{ marginBottom: 10 }}>{roundElimination.advancingCount} participants will advance. Review the players below before confirming.</p>
              <div className="standings-list">
                {roundElimination.eliminatedCandidates.map((p) => (
                  <div className="standing-row" key={p.id}>
                    <strong>{p.name}</strong>
                    <span className="standing-score">{Number(p.score).toFixed(2)} pts</span>
                  </div>
                ))}
              </div>
              <Button type="button" variant="danger" full style={{ marginTop: 12 }} onClick={() => action("confirm_eliminations")}>
                Confirm Elimination ({roundElimination.eliminatedCandidates.length})
              </Button>
            </div>
          )}
          {roundElimination?.eliminatedCandidates?.length > 0 && eliminationsConfirmed && (
            <p className="success-banner">Eliminations confirmed. {roundElimination.advancingCount} participants advance.</p>
          )}
          <Button type="button" variant="primary" full disabled={!eliminationsConfirmed} onClick={() => action("start_next_round")}>
            {round < rounds ? `Start Round ${String(round + 1).padStart(2, "0")} →` : "Finish Quiz & Reveal Podium →"}
          </Button>
          <Button
            type="button"
            variant="danger" full
            style={{ marginTop: 10 }}
            onClick={() => {
              if (window.confirm("End the quiz now? The current standings will be finalized and participants will move to the results screen.")) {
                action("end_quiz");
              }
            }}
          >
            End Quiz Early
          </Button>
        </section>
  );
}
