import getInitials from "../../../shared/utils/getInitials";

export default function ParticipantWaitingLobby({ participant, participants }) {
  return (
        <section className="lobby-content">
          <div className="lobby-title-block">
            <p className="lobby-room-label">ROOM {participant.code}</p>
            <h1>Ready in <span>Lobby</span></h1>
          </div>
          <section className="lobby-roster-card">
            <div className="lobby-roster-heading">
              <div>
                <p className="lobby-section-label">WAITING FOR HOST</p>
                <h2>You're on the roster.</h2>
              </div>
              <span className="lobby-connected-count">{participants.length} CONNECTED</span>
            </div>
            <p className="lobby-description">The match will begin automatically as soon as the host launches Round 01.</p>
            <div className="lobby-roster-divider" />
            {participants.length > 0 && (
              <div className="lobby-player-list">
                {participants.map((p) => (
                  <div className="lobby-player-row" key={p.id}>
                    <span className="lobby-player-avatar">{getInitials(p.name).slice(0, 1)}</span>
                    <strong>{p.name}{p.id === participant.id ? " (You)" : ""}</strong>
                    <span className="lobby-player-presence" aria-label="Connected" />
                  </div>
                ))}
              </div>
            )}
          </section>
        </section>
  );
}
