import getInitials from "../../../shared/utils/getInitials";

export default function ParticipantScoreboard({ status, leaderboard, participant }) {
  return (
        <section className={`participant-scoreboard-card ${status === "finished" ? "finished-scoreboard-card" : ""}`}>
          <p className="eyebrow">SCOREBOARD</p>
          <h2>{status === "finished" ? "Final Standings" : "Current Standings"}</h2>

          {leaderboard.length >= 3 && (
            <div className="podium-grid">
              {[leaderboard[1], leaderboard[0], leaderboard[2]].map((p, idx) => {
                const actualRank = idx === 0 ? 2 : idx === 1 ? 1 : 3;
                return (
                  <div className={`podium-slot rank-${actualRank}`} key={p.id}>
                    <span className="podium-rank">#{String(actualRank).padStart(2, "0")}</span>
                    <span className="avatar-monogram">{getInitials(p.name)}</span>
                    <span className="podium-name">{actualRank === 1 ? "👑 " : ""}{p.name}</span>
                    <span className="podium-score">{Number(p.score).toFixed(2)} pts</span>
                  </div>
                );
              })}
            </div>
          )}

          <div className="standings-list">
            {leaderboard.map((p) => (
              <div className="standing-row" key={p.id}>
                <div className="standing-left">
                  <span className="standing-rank">#{String(p.rank).padStart(2, "0")}</span>
                  <span className="avatar-monogram">{getInitials(p.name)}</span>
                  <strong>
                    {p.rank === 1 ? "👑 " : ""}{p.name} {p.id === participant.id ? "(You)" : ""} {p.eliminated ? "(Eliminated)" : ""}
                  </strong>
                </div>
                <span className="standing-score">{Number(p.score).toFixed(2)} pts</span>
              </div>
            ))}
          </div>
        </section>
  );
}
