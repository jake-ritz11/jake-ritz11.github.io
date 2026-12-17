import { Badge, Button, DiffView } from "@keystone-ui/ui";
import { APPROVAL_HUNKS } from "@/components/demos/agentData";

/**
 * The agent app's approval step, drawn with the same Keystone diff and buttons the app uses.
 * Hovering the card approves the edit: the buttons give way to the Approved badge.
 */
export function AgentPreview() {
  return (
    <div
      className="preview agent-art"
      role="img"
      aria-label="The agent app's approval step: a one-line fix to index.html shown as a diff, with Reject and Approve."
    >
      <div className="agent-art__frame" aria-hidden="true" inert>
        <DiffView
          path="index.html"
          hunks={APPROVAL_HUNKS}
          actions={
            <span className="agent-art__actions">
              <span className="agent-art__choice">
                <Button size="sm" variant="secondary" tabIndex={-1}>
                  Reject
                </Button>
                <Button size="sm" tabIndex={-1}>
                  Approve
                </Button>
              </span>
              <span className="agent-art__decided">
                <Badge tone="success" dot>
                  Approved
                </Badge>
              </span>
            </span>
          }
        />
      </div>
    </div>
  );
}
