import { useEffect, useState } from "react";
import { socket } from "../../../services/socket";
import { getSession } from "../../../services/auth";

export default function useHostSocket({
  apply,
  setError,
  setParticipants,
  setLeaderboard,
  setStatus,
  setQuestion,
  setRound,
  setSeconds,
  setRoundElimination,
  setEliminationsConfirmed,
  setExpandedPlayerId,
  setResultsRevealed,
  setArchivesVersion,
  setArchivesError
}) {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    socket.auth = (callback) => {
      getSession().then((current) => callback(current?.accessToken ? { accessToken: current.accessToken } : {})).catch(() => callback({}));
    };
    const connect = () => {
      setConnected(true);
      socket.emit("host_login", apply);
    };
    const disconnect = () => setConnected(false);
    const onConnectError = (err) => {
      setConnected(false);
      setError(err?.message || "Could not verify your account session.");
    };
    const onPeople = setParticipants;
    const onLeaderboard = setLeaderboard;
    const onStatus = setStatus;
    const onQuestion = (q) => {
      setQuestion(q);
      setRound(q.round);
      setSeconds(Math.max(0, Math.ceil((q.endsAt - Date.now()) / 1000)));
    };
    const onResume = (d) => setQuestion((q) => (q ? { ...q, endsAt: d.endsAt } : q));
    const onEnded = () => setQuestion(null);
    const onRound = (d) => {
      setRound(d.round);
      setRoundElimination(null);
      setEliminationsConfirmed(true);
      setStatus("running");
      setQuestion(null);
    };
    const onBreak = (d) => {
      setLeaderboard(d.leaderboard || []);
      setExpandedPlayerId(d.leaderboard?.[0]?.id || null);
      setRoundElimination(d);
      setEliminationsConfirmed(d.eliminationsConfirmed ?? true);
      setStatus("round_break");
      setQuestion(null);
    };
    const onEliminationsConfirmed = (d) => {
      setLeaderboard(d.leaderboard || []);
      setEliminationsConfirmed(true);
      setRoundElimination((current) => current ? { ...current, eliminatedCandidates: [], advancingCount: d.advancingCount } : current);
    };
    const onArchiveSaved = () => setArchivesVersion((v) => v + 1);
    const onArchiveError = (d) => setArchivesError(d?.message || "Could not save this quiz to your archive.");
    const onFinish = (d) => {
      setLeaderboard([]);
      setResultsRevealed(false);
      setStatus("finished");
      setQuestion(null);
    };
    const onRevealFinal = (d) => {
      setLeaderboard(d.leaderboard || []);
      setResultsRevealed(true);
      setExpandedPlayerId(d.leaderboard?.[0]?.id || null);
    };

    socket.on("connect", connect);
    socket.on("disconnect", disconnect);
    socket.on("connect_error", onConnectError);
    socket.on("participants_updated", onPeople);
    socket.on("leaderboard_updated", onLeaderboard);
    socket.on("competition_status_updated", onStatus);
    socket.on("question_started", onQuestion);
    socket.on("question_resumed", onResume);
    socket.on("question_ended", onEnded);
    socket.on("round_started", onRound);
    socket.on("round_finished", onBreak);
    socket.on("eliminations_confirmed", onEliminationsConfirmed);
    socket.on("competition_finished", onFinish);
    socket.on("quiz_archived", onArchiveSaved);
    socket.on("quiz_archive_error", onArchiveError);
    socket.on("final_leaderboard_revealed", onRevealFinal);
    socket.connect();

    return () => {
      socket.off("connect", connect);
      socket.off("disconnect", disconnect);
      socket.off("connect_error", onConnectError);
      socket.off("participants_updated", onPeople);
      socket.off("leaderboard_updated", onLeaderboard);
      socket.off("competition_status_updated", onStatus);
      socket.off("question_started", onQuestion);
      socket.off("question_resumed", onResume);
      socket.off("question_ended", onEnded);
      socket.off("round_started", onRound);
      socket.off("round_finished", onBreak);
      socket.off("eliminations_confirmed", onEliminationsConfirmed);
      socket.off("competition_finished", onFinish);
      socket.off("quiz_archived", onArchiveSaved);
      socket.off("quiz_archive_error", onArchiveError);
      socket.off("final_leaderboard_revealed", onRevealFinal);
      socket.disconnect();
      socket.auth = {};
    };
  }, [apply]);


  return connected;
}
