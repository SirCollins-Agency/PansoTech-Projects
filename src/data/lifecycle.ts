import backlog from "../../backlog.json";

const statusLabels: Record<string, string> = {
  proposed: "Proposed",
  ready: "Ready",
  committed: "Committed",
  in_progress: "In progress",
  in_review: "In review",
  done: "Done",
  declined: "Declined",
};

const current = backlog.sprints[0];

const formatRange = (start: string, end: string) => {
  const s = new Date(`${start}T00:00:00Z`);
  const e = new Date(`${end}T00:00:00Z`);
  const month = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  if (s.getUTCMonth() === e.getUTCMonth() && s.getUTCFullYear() === e.getUTCFullYear()) {
    return `${s.getUTCDate()} – ${e.getUTCDate()} ${month.format(e)}`;
  }
  return `${new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(s)} – ${month.format(e)}`;
};

export const sprint = {
  current: `Sprint ${current.id.replace("2026-S", "")} · ${current.name}`,
  window: formatRange(current.start, current.end),
  goal: current.goal,
  health: 94,
  items: current.items.map((item) => ({
    id: item.id,
    title: item.title,
    owner: item.organ,
    status: statusLabels[item.status] ?? "Planned",
    points: item.points,
  })),
};

export const phases = [
  {
    n: "01",
    title: "Public backlog",
    cadence: "Continuous",
    body: "Every platform and agency works from one visible backlog. Anyone may propose; the PCC triages; owners commit. Nothing important lives in a private inbox.",
    outputs: ["Proposal", "Triaged issue", "Owner & estimate"],
  },
  {
    n: "02",
    title: "Two-week sprints",
    cadence: "Every 14 days",
    body: "Each organ pulls a small, honest set of commitments. Weekly stand-ups surface blockers early. Scope may shrink; quality may not.",
    outputs: ["Sprint goal", "Committed items", "Weekly notes"],
  },
  {
    n: "03",
    title: "Community demo",
    cadence: "End of sprint",
    body: "Work is shown, not described. PCDA Members attend as of right; Friends and Guests by invitation. Demos are public by default and archived.",
    outputs: ["Demo recording", "Release notes", "Feedback log"],
  },
  {
    n: "04",
    title: "Retrospective",
    cadence: "After every cycle",
    body: "The Committee reflects without blame: what worked, what hurt, what changes next. Actions are assigned and carried into the next backlog.",
    outputs: ["Retro notes", "Action owners", "Standard updates"],
  },
];

export const definitionOfReady = [
  "A named owner and a sponsoring platform or agency",
  "A one-sentence outcome a Panso person would recognise",
  "An estimate and a sizing note",
  "Known dependencies and privacy impact",
  "A way to demonstrate completion at the community demo",
];

export const definitionOfDone = [
  "Built to Standard: accessible, documented, and reviewed",
  "Evidence attached — a link, a recording, or a measurement",
  "Privacy and community data protected",
  "Published in the backlog with its outcome recorded",
  "A named person can maintain it after the sprint",
];

export const metrics = [
  { value: "2 wks", label: "Sprint cadence" },
  { value: "1", label: "Public backlog" },
  { value: "100%", label: "Demos archived" },
  { value: "8", label: "Panso entities represented" },
];
