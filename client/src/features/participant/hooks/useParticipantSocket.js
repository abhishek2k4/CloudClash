import { useEffect } from "react";
import { socket } from "../../../services/socket";
import { getSession } from "../../../services/auth";

export default function useParticipantSocket({
  participantRef, serverClockOffsetRef, apply, autoJoin, onJoinFailure,
  setParticipants, setStatus, setLeaderboard, setResult, setRound,
  setQuestion, setSelected, setSubmitted, setPendingResult, setSeconds,
  setTotalSeconds, setEliminated, setPersonalReport,
  setPersonalRoundReport, setResultsRevealed, setParticipant, setError
}) {
  useEffect(() => {
    socket.auth = (callback) => {
      getSession().then((current) => callback(current?.accessToken ? { accessToken: current.accessToken } : {})).catch(() => callback({}));
    };
    const people = setParticipants;
    const onStatus = (nextStatus) => {
      setStatus(nextStatus);
      if (nextStatus === "paused") {
        setLeaderboard([]);
        setResult(null);
      }
    };
    const onQuestion = (q) => {
      if (participantRef.current?.eliminated) return;
      setRound(q.round || 0);
      setQuestion(q);
      setSelected(null);
      setSubmitted(false);
      setResult(null);
      setPendingResult(null);
      if (q.serverTime) serverClockOffsetRef.current = q.serverTime - Date.now();
      const rem = Math.max(0, Math.ceil((q.endsAt - (Date.now() + serverClockOffsetRef.current)) / 1000));
      setSeconds(rem);
      setTotalSeconds(q.duration || rem || 20);
      setStatus("running");
    };
    const onResume = (d) => {
      if (d.serverTime) serverClockOffsetRef.current = d.serverTime - Date.now();
      setQuestion((q) => (q ? { ...q, endsAt: d.endsAt, serverTime: d.serverTime } : q));
    };
    const onEnd = (d) => {
      if (d.serverTime) serverClockOffsetRef.current = d.serverTime - Date.now();
      setPendingResult(d);
      setSubmitted(true);
    };
    const onRound = (d) => {
      setRound(d.round || 0);
      setStatus("running");
      setResult({ message: "Round " + d.round + " is starting" });
    };
    const onBreak = (d) => {
      setRound(d.round || 0);
      setStatus("round_break");
      setQuestion(null);
      setLeaderboard([]);
      setPersonalRoundReport(null);
      setResult({ message: "Round complete" });
    };
    const onEliminationsConfirmed = (d) => {
      if (participantRef.current && (d.eliminatedIds || []).includes(participantRef.current.id)) {
        setEliminated(true);
        participantRef.current = { ...participantRef.current, eliminated: true };
        setQuestion(null);
        setSelected(null);
      }
    };
    const onFinish = (d) => {
      setStatus("finished");
      setLeaderboard([]);
      setResultsRevealed(false);
      setQuestion(null);
    };
    const onPersonalFinalReport = (d) => setPersonalReport(d.report || null);
    const onPersonalRoundReport = (d) => setPersonalRoundReport(d || null);
    const onFinalLeaderboardRevealed = (d) => {
      setLeaderboard(d.leaderboard || []);
      setResultsRevealed(true);
    };
    const onCancelled = () => {
      participantRef.current = null;
      setParticipant(null);
      setQuestion(null);
      setStatus("cancelled");
      setError("The host cancelled this quiz. You have been removed from the room.");
    };

    socket.on("participants_updated", people);
    socket.on("competition_status_updated", onStatus);
    socket.on("question_started", onQuestion);
    socket.on("question_resumed", onResume);
    socket.on("question_ended", onEnd);
    socket.on("round_started", onRound);
    socket.on("round_finished", onBreak);
    socket.on("eliminations_confirmed", onEliminationsConfirmed);
    socket.on("competition_finished", onFinish);
    socket.on("personal_final_report", onPersonalFinalReport);
    socket.on("personal_round_report", onPersonalRoundReport);
    socket.on("final_leaderboard_revealed", onFinalLeaderboardRevealed);
    socket.on("competition_cancelled", onCancelled);

    const connect = () => {
      const p = participantRef.current;
      if (p) {
        socket.emit(
          "join_competition",
          { name: p.name, code: p.code, participantId: p.id },
          (r) => apply(r, p.code)
        );
      }
    };

    const onConnectError = (err) => {
      const message = err?.message || "Could not connect to the quiz server.";
      setError(message);
      if (autoJoin) onJoinFailure?.(message);
    };
    socket.on("connect", connect);
    socket.on("connect_error", onConnectError);
    socket.connect();

    return () => {
      socket.off("participants_updated", people);
      socket.off("competition_status_updated", onStatus);
      socket.off("question_started", onQuestion);
      socket.off("question_resumed", onResume);
      socket.off("question_ended", onEnd);
      socket.off("round_started", onRound);
      socket.off("round_finished", onBreak);
      socket.off("eliminations_confirmed", onEliminationsConfirmed);
      socket.off("competition_finished", onFinish);
      socket.off("personal_final_report", onPersonalFinalReport);
      socket.off("personal_round_report", onPersonalRoundReport);
      socket.off("final_leaderboard_revealed", onFinalLeaderboardRevealed);
      socket.off("competition_cancelled", onCancelled);
      socket.off("connect", connect);
      socket.off("connect_error", onConnectError);
      socket.disconnect();
      socket.auth = {};
    };
  }, [apply, autoJoin, onJoinFailure, participantRef, serverClockOffsetRef, setParticipants, setStatus, setLeaderboard, setResult, setRound, setQuestion, setSelected, setSubmitted, setPendingResult, setSeconds, setTotalSeconds, setEliminated, setPersonalReport, setPersonalRoundReport, setResultsRevealed, setParticipant, setError]);
}
