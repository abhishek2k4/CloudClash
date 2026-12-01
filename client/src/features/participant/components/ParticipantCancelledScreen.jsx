export default function ParticipantCancelledScreen({ onHome }) {
  return (
      <main className="app-shell narrow">
        <section className="surface-card">
          <p className="eyebrow">ROOM CANCELLED</p>
          <h1>Quiz cancelled.</h1>
          <p className="muted" style={{ marginTop: 8 }}>
            The host has cancelled this room. You are no longer connected to the quiz.
          </p>
          <button type="button" className="btn btn-primary btn-full" style={{ marginTop: 20 }} onClick={onHome}>
            Back to Home
          </button>
        </section>
      </main>
  );
}
