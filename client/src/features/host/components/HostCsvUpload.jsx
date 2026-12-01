import { Button } from "../../../shared/ui";

export default function HostCsvUpload({ rounds, settings, counts, roundUploads, roundFilenames, error, requestHome, onBack, downloadRoundTemplate, uploadRound, discardRoundUpload, onContinue }) {
  return (
      <main className="host-csv-screen">
        <div className="host-flow-topbar">
          <button className="host-flow-back" onClick={onBack}>← Back to Authoring Method</button>
          <a className="host-flow-brand" href="/" aria-label="CloudClash home" onClick={(event) => { event.preventDefault(); requestHome(); }}>
            <img src="/assets/cloudclash/branding/logo-mark.svg" alt="" />
            <span>CLOUD<span>CLASH</span></span>
          </a>
        </div>
        <div className="host-csv-content">
        <header className="host-flow-heading host-csv-heading">
          <p className="host-flow-step">STEP 03 · ROUND CSV IMPORT</p>
          <h1>Upload questions by <span>round.</span></h1>
          <p>Download the shared CSV template, then upload a completed file separately for each round. Once all rounds have questions, you will advance to the lobby.</p>
        </header>

        <section className="host-flow-card host-csv-template-card">
          <div className="section-header" style={{ marginBottom: 12 }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 2 }}>SHARED FORMAT</p>
              <h2>CSV Question Template</h2>
            </div>
            <span className="status-chip">All rounds</span>
          </div>
          <Button
            type="button"
            variant="secondary" full
            onClick={downloadRoundTemplate}
          >
            Download CSV Template
          </Button>
          <p className="muted" style={{ marginTop: 12, fontSize: "0.8rem" }}>
            Columns: question, option_a, option_b, option_c, option_d, correct_option, explanation
          </p>
        </section>

        <div className="round-upload-list">
          {Array.from({ length: rounds }, (_, i) => i + 1).map((n) => (
            <section className="host-flow-card host-round-bank-card" key={n}>
              <div className="section-header">
                <div>
                  <p className="eyebrow" style={{ marginBottom: 2 }}>
                    ROUND {String(n).padStart(2, "0")} · {settings.roundSeconds[n] || 20}S · {settings.marks[n] || 5} PTS
                  </p>
                  <h2>Round {n} Bank</h2>
                </div>
                <span className="status-chip">
                  {counts[n] > 0 ? (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#22c55e" }}>
                      <span aria-hidden="true" style={{ fontWeight: 800, fontSize: "1rem" }}>✓</span>
                      {counts[n]} loaded
                    </span>
                  ) : "0 loaded"}
                </span>
              </div>

              <label className="upload-dropzone">
                <span>{counts[n] > 0 ? `Replace Round ${n} CSV` : `Upload Round ${n} CSV`}</span>
                <input type="file" accept=".csv,text/csv" onChange={(e) => uploadRound(e, n)} />
              </label>

              {counts[n] > 0 && (
                <Button
                  type="button"
                  variant="danger" full
                  style={{ marginTop: 10 }}
                  disabled={roundUploads[n] === "Discarding..."}
                  onClick={() => discardRoundUpload(n)}
                >
                  {roundUploads[n] === "Discarding..." ? "Discarding..." : "Discard uploaded questions"}
                </Button>
              )}

              {roundFilenames[n] && counts[n] > 0 && (
                <p className="muted" style={{ marginTop: 12, fontSize: "0.8rem", overflowWrap: "anywhere" }}>
                  <span style={{ color: "var(--text-muted, #94a3b8)" }}>File: </span>
                  {roundFilenames[n]}
                </p>
              )}

            </section>
          ))}
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="sticky-footer host-csv-sticky-footer">
          <div className="sticky-footer-inner">
            <span className="mono muted">
              {Array.from({ length: rounds }, (_, i) => i + 1).filter((n) => (counts[n] || 0) > 0).length}/{rounds} ROUNDS READY
            </span>
            <Button
              type="button"
              variant="primary"
              disabled={Array.from({ length: rounds }, (_, i) => i + 1).some((n) => (counts[n] || 0) < 1)}
              onClick={onContinue}
            >
              Continue to Host Dashboard →
            </Button>
          </div>
        </div>
        </div>
      </main>
  );
}
