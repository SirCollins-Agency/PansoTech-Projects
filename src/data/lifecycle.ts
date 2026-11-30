export const sprint = {
  current: "Sprint 01 · Foundation",
  window: "1 – 14 December 2026",
  goal: "Publish the Panso Portal, ratify the public backlog, and open the first community demo.",
  health: 94,
  items: [
    {
      id: "TPPC-001",
      title: "Publish the Panso Portal at pansoportal.cculture.net",
      owner: "PSTP",
      status: "In review",
      points: 8,
    },
    {
      id: "TPPC-002",
      title: "Ratify the single public backlog schema (backlog.json)",
      owner: "PCC",
      status: "Done",
      points: 3,
    },
    {
      id: "TPPC-003",
      title: "Publish The Panso Mirror, Vol. 1 No. 1",
      owner: "PCCA",
      status: "In progress",
      points: 8,
    },
    {
      id: "TPPC-004",
      title: "Charter the Orientation Agency and publish its service charter",
      owner: "POA",
      status: "In progress",
      points: 5,
    },
    {
      id: "TPPC-005",
      title: "Adopt SCLA v0.0.1 as an open, citable standard",
      owner: "PCC",
      status: "In review",
      points: 5,
    },
    {
      id: "TPPC-006",
      title: "Stand up the community demo ritual and publish the calendar",
      owner: "PCC",
      status: "Planned",
      points: 3,
    },
  ],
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
