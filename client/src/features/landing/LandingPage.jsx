import "./LandingPage.css";
import { Button, Input } from "../../shared/ui";

export default function LandingPage({
  authToast,
  setAuthToast,
  mobileNavOpen,
  setMobileNavOpen,
  session,
  navigate,
  handleSignOut,
  handleQuickJoin,
  prefillJoin,
  setPrefillJoin,
  profile
}) {
  return (
    <main className="landing-shell">
      {authToast && (
        <div className={`auth-toast ${authToast.type}`} role="status" aria-live="polite">
          <span className="auth-toast-icon" aria-hidden="true">{authToast.type === "success" ? "✓" : "!"}</span>
          <span>{authToast.message}</span>
          <button type="button" aria-label="Dismiss notification" onClick={() => setAuthToast(null)}>×</button>
        </div>
      )}

      <header className={`brand-bar landing-nav ${mobileNavOpen ? "mobile-nav-open" : ""}`}>
        <a className="brand-lockup" href="/" onClick={(event) => { event.preventDefault(); navigate("/"); }} aria-label="CloudClash home">
          <span className="brand-mark" aria-hidden="true"><img src="/assets/cloudclash/branding/logo-mark.svg" alt="" /></span>
          <span className="brand-name">CLOUD<span>CLASH</span></span>
        </a>
        <nav className="landing-nav-links" id="landing-main-navigation" aria-label="Main navigation">
          <a className="is-active" href="#" onClick={(event) => { event.preventDefault(); navigate("/"); setMobileNavOpen(false); }}>Home</a>
          <a href="#features" onClick={() => setMobileNavOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setMobileNavOpen(false)}>How it works</a>
          <a href="#built-for" onClick={() => setMobileNavOpen(false)}>Use cases</a>
        </nav>
        <div className="landing-header-actions">
          {session ? (
            <div className="account-header">
              <span className="header-account-email" title={session.user?.email}>{session.user?.email || "Account"}</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate("/profile")}>Profile</button>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleSignOut}>Sign out</button>
            </div>
          ) : (
            <><button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate("/account")}>Sign in</button><button type="button" className="btn btn-primary btn-sm" onClick={() => navigate("/account/signup")}>Create account</button></>
          )}
        </div>
        <button type="button" className="landing-menu-toggle"
          aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="landing-main-navigation" aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((open) => !open)}>
          <span /><span /><span />
        </button>
      </header>

      <section className="landing-hero-section">
        <div className="landing-hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> REAL-TIME QUIZ PLATFORM</p>
          <h1 className="hero-display-title"><span className="hero-title-light">THINK FAST.</span><span className="hero-title-highlight">CLASH HARDER.</span></h1>
          <p className="landing-hero-description">Host engaging, multi-round trivia quizzes for college fests, workshops, team events or just a fun game night.</p>
          <div className="hero-proof"><span>⚡</span> Live &amp; Interactive <b>▥</b> Smart Scoring <b>♧</b> Built for Events</div>
        </div>

        <div className="landing-entry-stack">
          <form className="quick-join-card" onSubmit={handleQuickJoin}>
            <div className="quick-join-header">
              <div><p className="eyebrow">01 / PLAYER ENTRY</p><h2>Join a room</h2></div>
              {/* <span className="entry-icon" aria-hidden="true">↗</span> */}
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="landing-code">Room code</label>
              <Input id="landing-code" className="input-control input-code" placeholder="ENTER CODE" maxLength={12} value={prefillJoin.code} onChange={(e) => setPrefillJoin((state) => ({ ...state, code: e.target.value.toUpperCase() }))} />
            </div>
            <div className="field-group">
              <label className="field-label" htmlFor="landing-name">{profile.gameName ? "Saved game name" : "Display name"}</label>
              <Input id="landing-name" className="input-control" placeholder="Enter your name" maxLength={40} value={prefillJoin.name} onChange={(e) => setPrefillJoin((state) => ({ ...state, name: e.target.value }))} />
            </div>
            <Button type="submit" variant="primary" full>Enter the arena <span aria-hidden="true">→</span></Button>
            <p className="entry-footnote">Joining as a player? No account needed.</p>
          </form>

          <button type="button" className="host-launch-card" onClick={() => navigate("/host")}>
            <span className="host-launch-symbol" aria-hidden="true">＋</span>
            <span className="host-launch-copy"><strong>Host a new quiz</strong><small>Sign in to configure rounds, upload CSV templates, and control live pacing.</small></span>
            <span className="host-launch-arrow" aria-hidden="true">↗</span>
          </button>
        </div>

      </section>

      <section className="showcase-section" id="features" aria-labelledby="showcase-title">
        <div className="section-kicker">THE GAME IS ON</div>
        <div className="showcase-heading">
          <h2 id="showcase-title">More than a quiz.<br /><em>It's game time.</em></h2>
          <p>Every second counts. Every point matters. Watch the room come alive as the leaderboard shifts.</p>
        </div>
        <div className="feature-ribbon">
          <article><img className="feature-icon" src="/assets/cloudclash/icons/live.svg" alt="" aria-hidden="true" /><div><h3>Live & interactive</h3><p>Questions, timers and results in real time.</p></div></article>
          <article><img className="feature-icon" src="/assets/cloudclash/icons/scoring.svg" alt="" aria-hidden="true" /><div><h3>Smart scoring</h3><p>Fast answers. Weighted points. Real stakes.</p></div></article>
          <article><img className="feature-icon" src="/assets/cloudclash/icons/events.svg" alt="" aria-hidden="true" /><div><h3>Built for events</h3><p>Bring a room full of people into the game.</p></div></article>
        </div>
      </section>

      <section className="built-for-section" id="built-for">
        <div className="section-kicker">MADE FOR THE MOMENT</div>
        <div className="built-for-heading"><h2>Bring your people.<br /><em>Bring the pressure.</em></h2><p>From a quick team face-off to a full-on campus showdown, CloudClash keeps the energy moving.</p></div>
        <div className="use-case-grid">
          <article className="use-case-card use-case-orange"><span className="use-case-number">01</span><img className="use-case-icon" src="/assets/cloudclash/icons/college.svg" alt="" aria-hidden="true" /><h3>Campus events</h3><p>Turn your college crowd into a live, competitive arena.</p><span className="use-case-tag">STUDENT CLUBS · FESTS</span></article>
          <article className="use-case-card use-case-yellow"><span className="use-case-number">02</span><img className="use-case-icon" src="/assets/cloudclash/icons/workshop.svg" alt="" aria-hidden="true" /><h3>Team battles</h3><p>Get teams thinking together and competing for the top spot.</p><span className="use-case-tag">OFFICES · COMMUNITIES</span></article>
          <article className="use-case-card use-case-ink"><span className="use-case-number">03</span><img className="use-case-icon" src="/assets/cloudclash/icons/casual.svg" alt="" aria-hidden="true" /><h3>Just for fun</h3><p>Make your next hangout a little more interesting.</p><span className="use-case-tag">FRIENDS · GAME NIGHTS</span></article>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-kicker">NO MANUAL. NO FUSS.</div>
        <div className="how-heading"><h2>Three steps.<br /><em>One winner.</em></h2><p>Getting a game going is ridiculously simple.</p></div>
        <div className="how-steps">
          <article><span>01</span><div><h3>Set the stage</h3><p>Hosts create a room, add questions, and configure the rounds.</p></div></article>
          <article><span>02</span><div><h3>Get in the game</h3><p>Players enter the room code and join from any browser.</p></div></article>
          <article><span>03</span><div><h3>Clash for the top</h3><p>Answer before time runs out and chase the live leaderboard.</p></div></article>
        </div>
      </section>

      <section className="landing-cta">
        <p className="eyebrow">YOUR ARENA IS WAITING</p>
        <h2>Ready to make<br /><em>some noise?</em></h2>
        <button type="button" className="btn btn-primary" onClick={() => document.getElementById("landing-code")?.focus()}>Join a game <span aria-hidden="true">→</span></button>
      </section>

      <footer className="landing-footer">
        <a className="brand-lockup" href="/" onClick={(event) => { event.preventDefault(); navigate("/"); }}>
          <span className="brand-mark" aria-hidden="true"><img alt="" src="/assets/cloudclash/branding/logo-mark.svg" /></span>
          <span className="brand-name">CLOUD<span>CLASH</span></span>
        </a>
        <span>ONE ROOM · ONE WINNER · NO INSTALLATION</span>
        <span>MADE FOR THE CLASH.</span>
      </footer>
    </main>
  );
}
