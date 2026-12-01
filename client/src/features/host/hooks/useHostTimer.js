import { useEffect, useState } from "react";

export default function useHostTimer(question, status) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!question || status !== "running") return;
    const tick = () => setSeconds(Math.max(0, Math.ceil((question.endsAt - Date.now()) / 1000)));
    tick();
    const timer = setInterval(tick, 200);
    return () => clearInterval(timer);
  }, [question, status]);

  return { seconds, setSeconds };
}
