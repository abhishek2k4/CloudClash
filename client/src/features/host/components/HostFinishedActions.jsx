export default function HostFinishedActions({ requestHome, onCreateAnotherQuiz }) {
  return (
        <div className="button-group" style={{ marginTop: 18 }}>
          <button type="button" className="btn btn-secondary" onClick={requestHome}>
            ← Back to Home
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setRoomCode("");
              setRoomName("");
              setStatus("idle");
              setRounds(2);
              setActiveConfigRound(1);
              setSettings({
                roundSeconds: { 1: 15, 2: 25 },
                marks: { 1: 10, 2: 20 },
                speedBonusPercent: 10,
                eliminationEnabled: false,
                advanceCounts: { 1: 0, 2: 0 }
              });
              setParticipants([]);
              setCounts({});
              setRound(0);
              setQuestion(null);
              setSeconds(0);
              setLeaderboard([]);
              setResultsRevealed(false);
              setLeaderboardView("overall");
              setLeaderboardRound(1);
              setExpandedPlayerId(null);
              setRoundElimination(null);
              setEliminationsConfirmed(true);
              setQuestions([blankQuestion()]);
              setError("");
              setImportStatus("");
              setRoundUploads({});
              setRoundFilenames({});
              setCopied(false);
              setStage("room");
            }}
          >
            Create Another Quiz
          </button>
        </div>
  );
}
