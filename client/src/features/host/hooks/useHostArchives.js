import { useEffect, useState } from "react";
import { getSession } from "../../../services/auth";

export default function useHostArchives(authenticated) {
  const [archives, setArchives] = useState([]);
  const [archivesLoading, setArchivesLoading] = useState(false);
  const [archivesError, setArchivesError] = useState("");
  const [archivesVersion, setArchivesVersion] = useState(0);

  useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;
    setArchivesLoading(true);
    setArchivesError("");
    getSession().then(async (current) => {
      if (!current?.accessToken) throw new Error("Please sign in again to load your quiz archives.");
      const response = await fetch(import.meta.env.VITE_SERVER_URL + "/api/archives", {
        headers: { Authorization: `Bearer ${current.accessToken}` }
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || "Could not load quiz archives.");
      if (!cancelled) setArchives(Array.isArray(payload.archives) ? payload.archives : []);
    }).catch((err) => {
      if (!cancelled) setArchivesError(err.message || "Could not load quiz archives.");
    }).finally(() => {
      if (!cancelled) setArchivesLoading(false);
    });
    return () => { cancelled = true; };
  }, [authenticated, archivesVersion]);

  return { archives, archivesLoading, archivesError, setArchivesError, setArchivesVersion };
}
