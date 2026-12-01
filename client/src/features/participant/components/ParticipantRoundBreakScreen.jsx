export default function ParticipantRoundBreakScreen({ participant, code, round, requestHome }) {
  return (
      <main className="participant-round-break-screen">
        <header className="lobby-topbar round-break-topbar">
          <div className="lobby-brand">
            <span className="lobby-brand-mark"><img src="/assets/cloudclash/branding/logo-mark.svg" alt="" /></span>
            <strong>CLOUD<span>CLASH</span></strong>
            <span>ROOM {participant?.code || code}</span>
          </div>
          <div className="lobby-topbar-actions">
            <span className="lobby-waiting-pill round-break-status-pill"><i /> ROUND BREAK</span>
            <button type="button" className="lobby-leave-button" onClick={requestHome}>Leave</button>
          </div>
        </header>
        <section className="round-break-content">
          <div className="round-break-card">
            <p className="lobby-section-label">ROUND {String(round).padStart(2, "0")} COMPLETE</p>
            <h1>Take a <span>breather.</span></h1>
            <p>The round has ended. Stay here while the host prepares the next round.</p>
            <div className="round-break-waiting"><i /><span>WAITING FOR THE NEXT ROUND</span></div>
          </div>
        </section>
      </main>
  );
}
