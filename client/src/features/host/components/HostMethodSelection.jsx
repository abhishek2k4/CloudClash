export default function HostMethodSelection({ roomName, roomCode, rounds, error, requestHome, onBack, onChooseCsv, onChooseManual }) {
  return (
      <main className="host-method-screen">
        <div className="host-flow-topbar">
          <button className="host-flow-back" onClick={onBack}>← Back to Host Dashboard</button>
          <a className="host-flow-brand" href="/" aria-label="CloudClash home" onClick={(event) => { event.preventDefault(); requestHome(); }}>
            <img src="/assets/cloudclash/branding/logo-mark.svg" alt="" />
            <span>CLOUD<span>CLASH</span></span>
          </a>
        </div>
        <div className="host-method-content">
        <header className="host-flow-heading host-method-heading">
          <p className="host-flow-step">STEP 02 · QUESTION AUTHORING</p>
          <h1>{roomName}<span className="host-title-period">.</span></h1>
          <p>Room Code <strong className="host-room-code">{roomCode}</strong> is active. Choose how you want to populate your {rounds} round{rounds === 1 ? "" : "s"}.</p>
        </header>

        <section className="host-method-grid">
          <button type="button" className="method-card" onClick={onChooseCsv}>
            <div className="host-method-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <div>
              <p className="eyebrow">OPTION A · BULK SCHEMA</p>
              <h2 style={{ marginBottom: 6 }}>Upload CSV Templates</h2>
              <p className="muted">
                Download the official CSV template for each round, fill in your questions offline, and upload per round.
              </p>
            </div>
          </button>

          <button
            type="button"
            className="method-card"
            onClick={onChooseManual}
          >
            <div className="host-method-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
            </div>
            <div>
              <p className="eyebrow">OPTION B · INTERACTIVE COMPOSER</p>
              <h2 style={{ marginBottom: 6 }}>Add Questions One by One</h2>
              <p className="muted">
                Draft prompts, assign them to specific rounds, mark answer keys, and attach optional explanations.
              </p>
            </div>
          </button>
        </section>

        {error && <div className="error-banner">{error}</div>}
        </div>
      </main>
  );
}
