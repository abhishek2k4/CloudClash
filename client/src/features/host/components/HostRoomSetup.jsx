import HostArchives from "./HostArchives";
import { Button, FormField, Input, Select } from "../../../shared/ui";

export default function HostRoomSetup({
  requestHome,
  roomName,
  setRoomName,
  rounds,
  setRounds,
  setActiveConfigRound,
  setSettings,
  error,
  connected,
  create,
  archives,
  archivesLoading,
  archivesError,
  expandedArchiveId,
  setExpandedArchiveId
}) {
return (
      <main className="host-setup-screen">
        <div className="host-flow-topbar">
          <button className="host-flow-back" onClick={requestHome}>← Back to Home</button>
          <a className="host-flow-brand" href="/" aria-label="CloudClash home" onClick={(event) => { event.preventDefault(); requestHome(); }}>
            <img src="/assets/cloudclash/branding/logo-mark.svg" alt="" />
            <span>CLOUD<span>CLASH</span></span>
          </a>
        </div>
        <div className="host-setup-content">
        <header className="host-flow-heading">
          <p className="host-flow-step">STEP 01 · ROOM SETUP</p>
          <h1>Create your <span>quiz.</span></h1>
          <p>Set up the room first. You can configure quiz rules from the host dashboard after creating it.</p>
        </header>
        <section className="host-flow-card host-room-form">
          <FormField id="room-name-input" label="Room Title">
            <Input id="room-name-input" className="input-control" autoFocus maxLength={60}
              placeholder="e.g. CLOUD CLASH FINALS" value={roomName}
              onChange={(e) => setRoomName(e.target.value)} />
          </FormField>
          <FormField id="round-count-input" label="Number of Rounds">
            <Select id="round-count-input" className="select-control" value={rounds}
              onChange={(e) => {
                const next = Number(e.target.value);
                setRounds(next);
                setActiveConfigRound((current) => Math.min(current, next));
                setSettings((current) => {
                  const roundSeconds = { ...current.roundSeconds };
                  const marks = { ...current.marks };
                  for (let n = 1; n <= next; n++) {
                    roundSeconds[n] ??= 20;
                    marks[n] ??= 10;
                  }
                  return { ...current, roundSeconds, marks };
                });
              }}>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} rounds</option>)}
            </Select>
          </FormField>
          <p className="muted" style={{ fontSize: "0.82rem" }}>Round timers, scoring, speed bonuses and optional elimination can be adjusted later from the host dashboard.</p>
          {error && <div className="error-banner">{error}</div>}
          <Button
            type="button"
            variant="primary"
            full
            style={{ marginTop: 18 }}
            disabled={!connected || !roomName.trim()}
            onClick={create}
          >
            Create Room & Continue →
          </Button>
        </section>

        <HostArchives
          archives={archives}
          archivesLoading={archivesLoading}
          archivesError={archivesError}
          expandedArchiveId={expandedArchiveId}
          setExpandedArchiveId={setExpandedArchiveId}
        />
        </div>
      </main>
    );
}
