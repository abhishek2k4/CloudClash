export default function ParticipantTopbar({ status, participant, requestHome }) {
  if (!participant) return null;
  return (
    <>
      {status === "waiting" ? (
        <header className="lobby-topbar">
          <div className="lobby-brand">
            <span className="lobby-brand-mark"><img src="/assets/cloudclash/branding/logo-mark.svg" alt="" /></span>
            <strong>CLOUD<span>CLASH</span></strong>
            <span>ROOM {participant.code}</span>
          </div>
          <div className="lobby-topbar-actions">
            <span className="lobby-waiting-pill"><i /> WAITING</span>
            <button type="button" className="lobby-leave-button" onClick={requestHome}>Leave</button>
          </div>
        </header>
      ) : status === "running" ? (
        <header className="lobby-topbar live-topbar">
          <div className="lobby-brand">
            <span className="lobby-brand-mark"><img src="/assets/cloudclash/branding/logo-mark.svg" alt="" /></span>
            <strong>CLOUD<span>CLASH</span></strong>
            <span>ROOM {participant.code}</span>
          </div>
          <div className="lobby-topbar-actions">
            <span className="lobby-waiting-pill live-running-pill"><i /> RUNNING</span>
            <button type="button" className="lobby-leave-button" onClick={requestHome}>Leave</button>
          </div>
        </header>
      ) : status === "finished" ? (
        <header className="lobby-topbar finished-topbar">
          <div className="lobby-brand">
            <span className="lobby-brand-mark"><img src="/assets/cloudclash/branding/logo-mark.svg" alt="" /></span>
            <strong>CLOUD<span>CLASH</span></strong>
            <span>ROOM {participant.code}</span>
          </div>
          <div className="lobby-topbar-actions">
            <span className="lobby-waiting-pill finished-status-pill"><i /> FINISHED</span>
            <button type="button" className="lobby-leave-button" onClick={requestHome}>Leave</button>
          </div>
        </header>
      ) : (
        <header className="dashboard-head">
          <div>
            <p className="eyebrow">PLAYER · {participant.name} · ROOM {participant.code}</p>
            <h1>Match Concluded</h1>
          </div>
          <div className="header-actions">
            <span className={`status-chip ${status}`}>{status.replace("_", " ")}</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={requestHome}>Leave</button>
          </div>
        </header>
      )}
    </>
  );
}
