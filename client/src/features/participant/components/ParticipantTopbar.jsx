const TOPBAR_STATES = {
  waiting: {
    headerClass: "",
    pillClass: "",
    label: "WAITING",
  },
  running: {
    headerClass: "live-topbar",
    pillClass: "live-running-pill",
    label: "RUNNING",
  },
  finished: {
    headerClass: "finished-topbar",
    pillClass: "finished-status-pill",
    label: "FINISHED",
  },
};

export default function ParticipantTopbar({ status, participant, requestHome }) {
  if (!participant) return null;

  const state = TOPBAR_STATES[status];
  if (!state) {
    return (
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
    );
  }

  return (
    <header className={`lobby-topbar ${state.headerClass}`}>
      <div className="lobby-brand">
        <span className="lobby-brand-mark">
          <img src="/assets/cloudclash/branding/logo-mark.svg" alt="" />
        </span>
        <strong>CLOUD<span>CLASH</span></strong>
        <span>ROOM {participant.code}</span>
      </div>
      <div className="lobby-topbar-actions">
        <span className={`lobby-waiting-pill ${state.pillClass}`}>
          <i /> {state.label}
        </span>
        <button type="button" className="lobby-leave-button" onClick={requestHome}>Leave</button>
      </div>
    </header>
  );
}
