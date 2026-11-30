import { useCallback, useEffect, useRef, useState } from "react";
import Host from "../features/host/Host";
import LandingPage from "../features/landing/LandingPage";
import Participant from "../features/participant/Participant";
import Account from "../features/account/Account";
import Profile from "../features/profile/Profile";
import { getProfile, getSession, signOut } from "../services/auth";
import { socket } from "../services/socket";
import "../styles/global.css";

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [prefillJoin, setPrefillJoin] = useState({ name: "", code: "" });
  const [isJoining, setIsJoining] = useState(false);
  const activeSessionRef = useRef(false);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState({ gameName: "", bio: "" });
  const [authReady, setAuthReady] = useState(false);
  const [authToast, setAuthToast] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const setActiveSession = useCallback((active) => {
    activeSessionRef.current = active;
  }, []);

  const navigate = (next) => {
    window.history.pushState({}, "", next);
    setPath(next);
  };

  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const queryParams = new URLSearchParams(window.location.search);
    const hasHashAuthResult = hashParams.has("type") || hashParams.has("error") || hashParams.has("error_code");
    const params = hasHashAuthResult ? hashParams : queryParams;
    const confirmationType = params.get("type");
    const hasConfirmationToken = params.has("access_token") || params.has("token_hash");

    if (confirmationType === "signup" && hasConfirmationToken) {
      setAuthToast({ type: "success", message: "Email confirmed successfully. You can now sign in to your CloudClash account." });
      window.history.replaceState({}, "", window.location.pathname);
    } else if (params.has("error") || params.has("error_code")) {
      setAuthToast({ type: "error", message: "That confirmation link is invalid or has expired. Please request a new one and try again." });
      window.history.replaceState({}, "", window.location.pathname);
    }

    getSession().then((current) => { setSession(current); setProfile(getProfile(current)); }).catch(() => {
      setSession(null);
      setProfile({ gameName: "", bio: "" });
    }).finally(() => setAuthReady(true));
  }, []);

  useEffect(() => {
    if (!authToast) return;
    const timeout = window.setTimeout(() => setAuthToast(null), 6500);
    return () => window.clearTimeout(timeout);
  }, [authToast]);

  useEffect(() => {
    const back = () => {
      if (activeSessionRef.current) {
        const leave = window.confirm("You're currently in a quiz. Leaving this page will take you out of the session. Do you want to leave?");
        if (!leave) {
          window.history.pushState({}, "", path);
          return;
        }
      }
      setPath(window.location.pathname);
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, [path]);

  const handleAuthenticated = (nextSession) => {
    setSession(nextSession);
    setProfile(getProfile(nextSession));
    setPrefillJoin((current) => ({ ...current, name: getProfile(nextSession).gameName || current.name }));
    navigate(path === "/host" ? "/host" : "/");
  };

  const handleSignOut = async () => {
    try {
      await signOut(session);
    } finally {
      socket.auth = {};
      setSession(null);
      setProfile({ gameName: "", bio: "" });
      setPrefillJoin((current) => ({ ...current, name: "" }));
    }
  };

  const handleProfileUpdated = (nextSession, nextProfile) => {
    setSession(nextSession);
    setProfile(nextProfile);
    setPrefillJoin((current) => ({ ...current, name: nextProfile.gameName }));
  };

  useEffect(() => {
    if (profile.gameName) setPrefillJoin((current) => current.name ? current : { ...current, name: profile.gameName });
  }, [profile.gameName]);

  const handleJoinFailure = useCallback((message) => {
    setIsJoining(false);
    setAuthToast({ type: "error", message });
  }, []);

  const handleQuickJoin = (e) => {
    e.preventDefault();
    if (!prefillJoin.code.trim() || !prefillJoin.name.trim()) {
      setAuthToast({ type: "error", message: "Enter your room code and display name first." });
      return;
    }
    setAuthToast(null);
    setIsJoining(true);
  };

  if (path === "/host") {
    if (!authReady) return <main className="app-shell narrow"><section className="surface-card">Loading account...</section></main>;
    if (!session) return <Account onAuthenticated={handleAuthenticated} onBack={() => navigate("/")} />;
    return <Host onHome={() => navigate("/")} onActivityChange={setActiveSession} />;
  }

  if (path === "/profile") {
    if (!authReady) return <main className="app-shell narrow"><section className="surface-card">Loading account...</section></main>;
    if (!session) return <Account onAuthenticated={handleAuthenticated} onBack={() => navigate("/")} />;
    return <Profile session={session} onBack={() => navigate("/")} onProfileUpdated={handleProfileUpdated} />;
  }

  if (path === "/account" || path === "/account/signup") {
    return <Account initialMode={path.endsWith("signup") ? "signup" : "login"} onAuthenticated={handleAuthenticated} onBack={() => navigate("/")} />;
  }

  if (isJoining) {
    return (
      <Participant
        initialName={prefillJoin.name}
        initialCode={prefillJoin.code}
        autoJoin
        onJoinFailure={handleJoinFailure}
        onHome={() => {
          setIsJoining(false);
          setPrefillJoin({ name: "", code: "" });
        }}
        onActivityChange={setActiveSession}
      />
    );
  }

  return (
    <LandingPage
      authToast={authToast}
      setAuthToast={setAuthToast}
      mobileNavOpen={mobileNavOpen}
      setMobileNavOpen={setMobileNavOpen}
      session={session}
      navigate={navigate}
      handleSignOut={handleSignOut}
      handleQuickJoin={handleQuickJoin}
      prefillJoin={prefillJoin}
      setPrefillJoin={setPrefillJoin}
      profile={profile}
    />
  );
}
}
