import { useCallback } from "react";
import { socket } from "../../../services/socket";

export default function useHostAction(setError) {
  return useCallback((event, payload, done, failed) => {
    setError("");
    const callback = (response) => {
      if (!response?.success) {
        setError(response?.message || "Action failed.");
        failed?.(response);
      } else done?.(response);
    };
    if (payload === undefined) socket.emit(event, callback);
    else socket.emit(event, payload, callback);
  }, [setError]);
}
