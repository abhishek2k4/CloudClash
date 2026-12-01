import { useEffect } from "react";

export default function useParticipantClock({ question, status, pendingResult, serverClockOffsetRef, setSeconds, setResult, setPendingResult }) {
  useEffect(() => {
    if (!question || status !== "running") return;
    const tick = () =>
      setSeconds(Math.max(0, Math.ceil((question.endsAt - (Date.now() + serverClockOffsetRef.current)) / 1000)));
    tick();
    const t = setInterval(tick, 200);
    return () => clearInterval(t);
  }, [question, status]);

  useEffect(() => {
    if (!pendingResult || !question || status !== "running") return;
    const revealWhenDeadlinePasses = () => {
      if (Date.now() + serverClockOffsetRef.current >= question.endsAt) {
        setResult(pendingResult);
        setPendingResult(null);
      }
    };
    revealWhenDeadlinePasses();
    const timer = setInterval(revealWhenDeadlinePasses, 50);
    return () => clearInterval(timer);
  }, [pendingResult, question, status]);
}
