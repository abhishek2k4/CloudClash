import { Button } from "../../../shared/ui";

export default function HostLiveQuestion({ status, round, question, settings, seconds, timerState, progressPct, action }) {
  return (
        <section className="arena-card host-live-panel">
          <div className="timer-track">
            <div
              className={`timer-fill ${timerState}`}
              style={{ width: `${status === "paused" ? 100 : progressPct}%` }}
            />
          </div>

          <div className="question-hud">
            <span className="hud-badge">
              ROUND {String(round).padStart(2, "0")} · QUESTION {question?.questionNumber || "—"}/
              {question?.totalQuestions || "—"} · {question?.marks || settings.marks[round]} PTS
            </span>
            <span className={`timer-readout ${timerState}`}>
              {status === "paused" ? "PAUSED" : `${seconds}s`}
            </span>
          </div>

          <h2 className="question-prompt">
            {status === "paused"
              ? "Match paused by host"
              : question?.text || "Preparing next question..."}
          </h2>

          {question && (
            <div className="options-grid">
              {question.options.map((o, i) => (
                <div className="option-tile host-readonly" key={i}>
                  <span className="option-key">{String.fromCharCode(65 + i)}</span>
                  <span>{o}</span>
                </div>
              ))}
            </div>
          )}

          <div className="host-controls-bar">
            <span className="muted" style={{ fontSize: "0.82rem" }}>
              {status === "paused"
                ? "Player timers are frozen."
                : "Advances automatically when timer reaches 0s."}
            </span>
            <div className="button-group">
              {status === "running" ? (
                <Button
                  type="button"
                  variant="warning"
                  onClick={() => action("pause_quiz")}
                >
                  Pause Quiz
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => action("resume_quiz")}
                >
                  Resume Quiz
                </Button>
              )}
              <Button
                type="button"
                variant="danger"
                onClick={() => {
                  if (window.confirm("End this quiz for everyone?")) action("end_quiz");
                }}
              >
                End Quiz
              </Button>
            </div>
          </div>
        </section>
  );
}
