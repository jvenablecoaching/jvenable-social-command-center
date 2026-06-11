export function getNextAction({
  shredLeads,
  dmStarted,
  trialsStarted,
  paidClients,
}: {
  shredLeads: number;
  dmStarted: number;
  trialsStarted: number;
  paidClients: number;
}) {
  if (shredLeads > 0) {
    return {
      priority: "HIGH",
      action: "Reply to SHRED leads",
    };
  }

  if (dmStarted > 0) {
    return {
      priority: "HIGH",
      action: "Continue DM conversations",
    };
  }

  if (trialsStarted > 0) {
    return {
      priority: "MEDIUM",
      action: "Follow up with trial users",
    };
  }

  return {
    priority: "LOW",
    action: "No urgent actions",
  };
}