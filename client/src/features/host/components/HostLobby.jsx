import { Button } from "../../../shared/ui";

import getInitials from "../../../shared/utils/getInitials";

export default function HostLobby({ rounds, settings, counts, participants, roomCode, setStage, action, onHome }) {
  return (
        <div className="host-lobby-grid host-control-lobby-grid">
          <section className="surface-card host-control-panel host-question-overview">
            <div className="section-header">
              <div>
                <p className="eyebrow host-lobby-eyebrow">QUESTION BANK</p>
                <h2>Round Overview</h2>
              </div>
              <span className="mono muted">{rounds} Rounds</span>
            </div>

            <div className="standings-list">
              {Array.from({ length: rounds }, (_, i) => i + 1).map((n) => (
                <div className="standing-row" key={n}>
                  <div>
                    <strong>Round {String(n).padStart(2, "0")}</strong>
                    <p className="muted host-lobby-round-meta">
                      {settings.roundSeconds[n] || 20}s timer · {settings.marks[n] || 5} pts/Q · {n < rounds && (settings.eliminationEnabled ? (settings.advanceCounts?.[n] ? `keep top ${settings.advanceCounts[n]}` : "everyone advances") : "elimination off")}
                    </p>
                  </div>
                  <span className="standing-score">{counts[n] || 0} Qs</span>
                </div>
              ))}
            </div>

            <Button type="button" variant="secondary" full className="host-lobby-action-primary"
              onClick={() => setStage("advanced")}>
              Configure Quiz Settings
            </Button>
            <Button type="button" variant="secondary" full className="host-lobby-action-secondary"
              onClick={() => setStage("method")}>
              Edit Question Bank
            </Button>
          </section>

          <section className="surface-card host-control-panel host-player-lobby">
            <div className="section-header">
              <div>
                <p className="eyebrow" style={{ marginBottom: 2 }}>WAITING LOBBY</p>
                <h2>Connected Players</h2>
              </div>
              <span className="status-chip">{participants.length} Joined</span>
            </div>

            {participants.length > 0 ? (
              <div className="roster-grid">
                {participants.map((p) => (
                  <div className="player-chip" key={p.id}>
                    <span className="avatar-monogram">{getInitials(p.name)}</span>
                    <span className="player-chip-name">{p.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="muted host-lobby-empty">
                Share code <strong className="mono">{roomCode}</strong> with players to populate the lobby.
              </p>
            )}

            {Array.from({ length: rounds }, (_, i) => i + 1).some((n) => !counts[n]) && (
              <div className="error-banner">
                Missing questions for:{" "}
                {Array.from({ length: rounds }, (_, i) => i + 1)
                  .filter((n) => !counts[n])
                  .map((n) => `Round ${n}`)
                  .join(", ")}
                .
              </div>
            )}

            <Button
              type="button"
              variant="primary" full
              className="host-lobby-action-primary"
              disabled={
                !participants.length ||
                Array.from({ length: rounds }, (_, i) => i + 1).some((n) => !counts[n])
              }
              onClick={() => action("start_quiz")}
            >
              Start Live Match →
            </Button>
            <Button type="button" variant="danger" full className="host-lobby-action-secondary"
              onClick={() => {
                if (!window.confirm("Cancel this quiz room? All connected participants will be removed and the room code will stop working.")) return;
                action("cancel_quiz", undefined, () => onHome());
              }}>
              Exit & Cancel Quiz
            </Button>
          </section>
        </div>
  );
}
