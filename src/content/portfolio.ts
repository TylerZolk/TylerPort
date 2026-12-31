export type Role = {
  id: string;
  title: string;
  org: string;
  when: string;
  did: string[];
};

export type Project = {
  id: string;
  name: string;
  kind: string;
  about: string[];
  stack?: string;
  code?: string;
};

export const INTRO =
  "I write software and run live events. I study computer science at the University of South Carolina, with a focus on cybersecurity.";

export const OPEN_TO =
  "I’m open to jobs in software, product, cybersecurity, AI and anything close to it.";

export const EMAIL = "tylerzolk@gmail.com";
export const GITHUB = "https://github.com/TylerZolk";
export const LINKEDIN = "https://linkedin.com/in/tylerzolkos";

export const ROLES: Role[] = [
  {
    id: "cb-group",
    title: "Software Engineering Intern",
    org: "CB Group LLC",
    when: "May to September 2026",
    did: [
      "I built ShiftSync, a scheduling app that handles availability, shift templates and schedules for several restaurant locations.",
      "I worked on an inventory system to track stock and make ordering easier.",
      "I built and maintained other internal tools for the business.",
    ],
  },
  {
    id: "hackathons",
    // The joiner keeps "Front-End" on one line.
    title: "Software and Front-\u2060End Developer",
    org: "Projects and hackathons",
    when: "2024 to present",
    did: [
      "I build full-stack apps with React, Next.js, FastAPI and PostgreSQL.",
      "I’ve competed at the Dominion Energy hackathon and PalmettoHacks 2026.",
    ],
  },
  {
    id: "tedx-director",
    title: "Production Director and Producer",
    org: "TEDxCongaree Vista",
    when: "September 2026 to present",
    did: [
      "I’m in charge of production for the event.",
      "I came back for this after being Technical Producer in the spring.",
    ],
  },
  {
    id: "tedx-producer",
    title: "Technical Producer",
    org: "TEDxCongaree Vista",
    when: "January to April 2026",
    did: [
      "I set up the AV, handled the livestream and worked production on site.",
      "I worked with the speakers and venue staff so nothing broke on show day.",
      "I wrote the run-of-show and the tech checklists the whole crew used.",
    ],
  },
  {
    id: "loose-cockaboose",
    title: "General Manager",
    org: "The Loose Cockaboose",
    when: "2025 to present",
    did: [
      "I run daily operations, staffing and logistics for a busy venue.",
      "I set up systems that cut our prep time and help us turn events around faster.",
      "I deal with vendors and inventory, and coordinate event days.",
    ],
  },
  {
    id: "inspire-columbia",
    title: "Chief Marketing Officer",
    org: "Inspire Columbia",
    when: "2026 to present",
    did: [
      "I run brand strategy and marketing for a nonprofit that puts on community events.",
      "I built our social content, partnerships and outreach, and I manage all three.",
      "Campaigns I directed brought in more attendees and sponsors.",
    ],
  },
  {
    id: "ktp",
    title: "Director of Marketing",
    org: "Kappa Theta Pi",
    when: "May to December 2026",
    did: [
      "I was on the exec board of USC’s chapter of KTP, a co-ed professional tech fraternity.",
      "I ran the marketing and branding we used to recruit on campus.",
      "I helped members find jobs and meet other people in tech.",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "nfltracking",
    name: "NFLTracking",
    kind: "Computer vision",
    about: [
      "Give it a football clip and it plots every player on a 2D field with their speed, team and jersey number.",
      "I scored it against the NFL’s own tracking data, on plays I’d held back for testing. The median position error was 0.46 yards.",
    ],
    stack: "Python, PyTorch, OpenCV",
    code: "https://github.com/TylerZolk/NFLTracking",
  },
  {
    id: "polepadai",
    name: "PolePadAI",
    kind: "Dominion Energy hackathon",
    about: [
      "An app for inspecting utility poles. I did the front end, API integration, dashboard, sign-in and deployment.",
    ],
    stack: "Next.js, React, TypeScript, Tailwind CSS",
    code: "https://github.com/TylerZolk/GridstormFrontEnd",
  },
  {
    id: "palmettoinsurance",
    name: "PalmettoInsurance",
    kind: "PalmettoHacks 2026, Capgemini",
    about: [
      "An insurance app. You file a claim with photos, AI sorts it and a person approves it. Filing takes under two minutes, and the AI was 91% accurate.",
      "It also has usage-based pricing and a policy assistant that speaks several languages.",
    ],
    stack: "Next.js, TypeScript, Azure, OpenAI, Cosmos DB",
    code: "https://github.com/TylerZolk/PalmettoInsurance",
  },
  {
    id: "vulnvault",
    name: "VulnVault",
    kind: "Cybersecurity",
    about: [
      "Keeps track of software vulnerabilities and the products they affect. The API, business logic and database each have their own layer.",
    ],
    stack: "Python, FastAPI, PostgreSQL",
    code: "https://github.com/TylerZolk/CSCE548Project",
  },
  {
    id: "sc-economics",
    name: "SC Economics Volunteers",
    kind: "Live site",
    about: [
      "Tracks volunteer events and hours, with a dashboard for admins. It replaced spreadsheets that couldn’t keep up.",
    ],
    stack: "Next.js, Prisma, Tailwind CSS",
    code: "https://github.com/ktp-usc/sc-economics-volunteers",
  },
  {
    id: "shiftsync",
    name: "ShiftSync",
    kind: "Live site",
    about: [
      "Shift scheduling for restaurant groups. Staff put in their availability and clock in with a PIN, managers build the schedule, and owners can see every location.",
    ],
    stack: "Next.js, React, TypeScript, Tailwind CSS",
    code: "https://github.com/TylerZolk/TLCSchedule",
  },
  {
    id: "events",
    name: "Inspire Columbia and TEDx",
    kind: "Live events",
    about: [
      "Branding, marketing, AV and operations for community events in Columbia, South Carolina. I’ve done everything from designing the decks to running the AV.",
    ],
  },
];

export const TOOLS = [
  {
    kind: "Languages and frameworks",
    names:
      "Python, TypeScript, JavaScript, Java, C++, PHP, React, Next.js, Tailwind CSS, Flutter, PyTorch, OpenCV",
  },
  {
    kind: "Databases and back end",
    names:
      "PostgreSQL, MySQL, Prisma, FastAPI, Supabase, Firebase, AWS RDS, DynamoDB, S3",
  },
  {
    kind: "Everything else",
    names: "Git, GitHub, Vercel, Railway, VS Code, Adobe Suite, Figma, Canva",
  },
];
