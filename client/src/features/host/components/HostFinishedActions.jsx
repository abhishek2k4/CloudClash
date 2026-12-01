import { Button } from "../../../shared/ui";

export default function HostFinishedActions({ requestHome, onCreateAnotherQuiz }) {
  return (
    <div className="button-group" style={{ marginTop: 18 }}>
      <Button variant="secondary" onClick={requestHome}>← Back to Home</Button>
      <Button variant="primary" onClick={onCreateAnotherQuiz}>Create Another Quiz</Button>
    </div>
  );
}
