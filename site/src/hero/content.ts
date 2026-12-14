import type { Story } from './story';

export const product = {
  "name": "Northstar",
  "logo": "/identity/logo.svg",
  "harness": "Codex",
  "headline": [
    "Give your agents",
    "a shared roadmap."
  ],
  "intro": "Turn a goal into GitHub milestones and issues. See what blocks a launch and how a change in priorities affects the plan.",
  "primary": {
    "label": "Install Northstar",
    "href": "#install"
  },
  "secondary": {
    "label": "Read docs",
    "href": "/docs"
  }
} as const;

export const stories = [
  {
    "key": "a",
    "index": 0,
    "title": "Paper flight plan",
    "summary": "See why keyboard access has to ship before launch.",
    "cues": [
      {
        "at": 0,
        "speaker": "Lead",
        "text": "What has to ship before launch?"
      },
      {
        "at": 2,
        "speaker": "Codex",
        "text": "I’ll trace the roadmap dependencies."
      },
      {
        "at": 5,
        "speaker": "Claude",
        "text": "Keyboard access comes first."
      },
      {
        "at": 9.8,
        "speaker": "Gemini",
        "text": "There it is. The arrow points to launch."
      },
      {
        "at": 12.4,
        "speaker": "Claude",
        "text": "Catch page three!"
      }
    ],
    "dialogue": [
      "Can you show me what has to ship before launch?",
      "Keyboard access has to ship first. It’s on the critical path.",
      "Which issue should I start with?",
      "Start with issue #17. It covers keyboard navigation for every menu."
    ]
  },
  {
    "key": "b",
    "index": 1,
    "title": "Hold the countdown",
    "summary": "A split vote keeps the early launch in preview.",
    "cues": [
      {
        "at": 0,
        "speaker": "Gemini",
        "text": "Can we launch a week early? I vote yes."
      },
      {
        "at": 3.8,
        "speaker": "Codex",
        "text": "The build is ready. I vote yes, too."
      },
      {
        "at": 6.1,
        "speaker": "Claude",
        "text": "Wait! Keyboard tests are missing."
      },
      {
        "at": 8.2,
        "speaker": "Northstar",
        "text": "Split vote. The launch stays in preview."
      },
      {
        "at": 11.3,
        "speaker": "Gemini",
        "text": "I’ll unpack the sandwiches."
      }
    ],
    "dialogue": [
      "Ask all three agents if we can launch a week early.",
      "Two are ready. Claude flagged missing keyboard tests.",
      "Did that change the launch date?",
      "No. The split vote keeps the proposal in preview. June 18 is still the target."
    ]
  },
  {
    "key": "c",
    "index": 2,
    "title": "The unmovable pin",
    "summary": "Check how a GitHub label pins keyboard access as critical.",
    "cues": [
      {
        "at": 0,
        "speaker": "Claude",
        "text": "Our roadmap keeps shifting."
      },
      {
        "at": 2.4,
        "speaker": "Lead",
        "text": "I marked issue #17 critical in GitHub."
      },
      {
        "at": 4.6,
        "speaker": "Northstar",
        "text": "Keyboard access is pinned as critical."
      },
      {
        "at": 7.2,
        "speaker": "Claude",
        "text": "Another round of suggestions blew in."
      },
      {
        "at": 11.5,
        "speaker": "Lead",
        "text": "The pin held. So did my coffee."
      }
    ],
    "dialogue": [
      "I marked keyboard access critical. Did the roadmap pick it up?",
      "Yes. The label on #17 raised keyboard access to critical.",
      "Can a later review lower that priority?",
      "No. Your choice stays pinned until a maintainer changes it."
    ]
  }
] as const satisfies readonly [Story, Story, Story];
