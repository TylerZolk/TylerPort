/** The colours of card the crowd can hold up. */
export const CARDS = {
  garnet: [140, 15, 28],
  white: [255, 255, 255],
  black: [16, 12, 12],
  yellow: [255, 199, 44],
  sky: [116, 192, 236],
  green: [31, 107, 53],
} as const;

export type Card = keyof typeof CARDS;

/** A picture is either drawn from flat shapes or spelled out in words. */
export type Picture = {
  bg: Card;
  ground?: Card;
  size?: readonly [width: number, height: number];
  shapes?: readonly (readonly [Card, string])[];
  words?: readonly (readonly [Card, string])[];
  /** Spread above the info card instead of sitting beside it. */
  wide?: boolean;
};

export const cardColor = (card: Card) => `rgb(${CARDS[card].join(" ")})`;

const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

/** The X's and O's of a playbook. */
const playerO = (x: number, y: number) =>
  `${circle(x, y, 8)}M${x - 4} ${y}a4 4 0 1 1 8 0a4 4 0 1 1-8 0z`;
const playerX = (x: number, y: number) =>
  `M${x - 8} ${y - 5}l3-3 5 5 5-5 3 3-5 5 5 5-3 3-5-5-5 5-3-3 5-5z`;

const CALENDAR_DAYS: Card[] = [
  "garnet", "sky", "black", "white", "garnet", "green",
  "sky", "garnet", "garnet", "black", "yellow", "sky",
  "white", "green", "sky", "garnet", "black", "garnet",
  "black", "yellow", "garnet", "sky", "white", "green",
];

/** One palmetto leaf, at an angle measured from straight up. */
const frond = (degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  const [x, y] = [Math.sin(angle), -Math.cos(angle)];
  const at = (along: number, across: number, droop: number) =>
    `${(54 + x * along - y * across).toFixed(1)} ${(40 + y * along + x * across + droop).toFixed(1)}`;
  const droop = Math.abs(x) * 9;
  return `M${at(0, 0, 0)}Q${at(20, 11, 0)} ${at(38, 0, droop)}Q${at(20, -11, 0)} ${at(0, 0, 0)}z`;
};

const raisedHand = (x: number, y: number) =>
  `M${x} ${y + 5}h4v12h-4zM${x + 5} ${y + 1}h4v16h-4zM${x + 10} ${y}h4v17h-4zM${x + 15} ${y + 4}h4v13h-4z` +
  `M${x} ${y + 16}h19v4l5-7 4 2-7 15-4 4V80H${x + 3}V${y + 33}l-3-4z`;

export const PICTURES: Record<string, Picture> = {
  home: { bg: "garnet", wide: true, words: [["white", "TYLER"], ["white", "ZOLKOS"]] },
  skills: {
    bg: "sky",
    size: [92, 66],
    shapes: [
      ["black", "M28 18V4q0-4 4-4h28q4 0 4 4v14h-7V7H35v11z"],
      ["garnet", "M4 16h84q4 0 4 4v46H0V20q0-4 4-4z"],
      ["black", "M0 32h92v5H0z"],
      ["yellow", "M16 27h12v16H16zM64 27h12v16H64z"],
    ],
  },
  contact: { bg: "garnet", words: [["white", "SAY"], ["yellow", "HI!"]] },
  lost: { bg: "garnet", wide: true, words: [["white", "404"]] },

  // Roles
  "cb-group": {
    bg: "yellow",
    size: [80, 66],
    shapes: [
      ["black", "M0 4h80v62H0z"],
      ["garnet", "M3 7h74v12H3z"],
      ["white", "M3 21h74v42H3zM14 0h5v12h-5zM61 0h5v12h-5z"],
      ...CALENDAR_DAYS.map(
        (card, i) =>
          [card, `M${6 + (i % 6) * 11.7} ${24 + Math.floor(i / 6) * 9.6}h9.6v7.4h-9.6z`] as const,
      ),
    ],
  },
  hackathons: {
    bg: "green",
    size: [100, 66],
    shapes: [
      ["black", "M12 0h76v56H12z"],
      ["white", "M17 5h66v44H17z"],
      ["garnet", "M23 11h22v5H23zM29 27h16v5H29z"],
      ["sky", "M29 19h30v5H29zM23 35h34v5H23z"],
      ["yellow", "M49 11h20v5H49zM49 27h26v5H49zM61 35h8v5h-8z"],
      ["black", "M0 56h100l-6 10H6z"],
      ["white", "M42 56h16v4H42z"],
    ],
  },
  "tedx-director": {
    bg: "black",
    size: [90, 80],
    shapes: [
      ["yellow", "M36 14h18l28 54H8z"],
      ["garnet", "M8 68q0-9 37-9t37 9-37 9-37-9z"],
      ["white", "M0 0h90v4H0zM43 4h4v4h-4zM35 8h20l3 10H32z"],
    ],
  },
  "tedx-producer": {
    bg: "white",
    size: [74, 76],
    shapes: [
      ["garnet", circle(37, 34, 34)],
      ["white", "M25 16a12 12 0 0 1 24 0v18a12 12 0 0 1-24 0zM17 32h5q0 18 15 18t15-18h5q0 21-17 23v12h11v5H23v-5h11V55Q17 53 17 32z"],
      ["black", "M25 20h9v3h-9zM25 27h9v3h-9zM40 20h9v3h-9zM40 27h9v3h-9z"],
    ],
  },
  "loose-cockaboose": {
    bg: "sky",
    size: [88, 58],
    shapes: [
      ["black", "M26 0h36v3H26zM2 14h84v4H2zM2 44h84v4H2zM0 56h88v3H0z"],
      ["garnet", "M30 3h28v11H30zM8 18h72v26H8z"],
      ["yellow", "M34 6h8v5h-8zM46 6h8v5h-8zM15 24h12v10H15zM61 24h12v10H61z"],
      ["white", "M37 22h14v22H37z"],
      ["black", [18, 32, 56, 70].map((x) => circle(x, 50, 6)).join("")],
    ],
  },
  "inspire-columbia": {
    bg: "white",
    size: [86, 66],
    shapes: [
      ["garnet", "M22 20L58 2v52L22 38z"],
      ["black", "M8 19h15v20H8zM57 0h6v57h-6zM16 39h12l5 24H21z"],
      ["yellow", "M68 26h16v6H68zM67 14l13-9 3 5-13 9zM67 43l13 9 3-5-13-9z"],
    ],
  },
  ktp: {
    bg: "yellow",
    size: [126, 50],
    shapes: [
      ["black", "M0 0h12v18L25 0h14L22 23l18 27H25L12 30v20H0zM88 0h38v50h-12V11h-14v39H88z"],
      ["black", "M63 0q19 0 19 25t-19 25-19-25 19-25zM63 11q-7 0-7 14t7 14 7-14-7-14z"],
      ["black", "M59 21h8v8h-8z"],
    ],
  },

  // Projects
  nfltracking: {
    bg: "green",
    size: [104, 72],
    shapes: [
      ["yellow", [14, 52, 90].map((x) => playerX(x, 10)).join("")],
      ["white", [14, 52, 90].map((x) => playerO(x, 62)).join("")],
      ["white", "M88 50V38H40v-7L26 40l14 9v-7h44v8z"],
    ],
  },
  polepadai: {
    bg: "sky",
    ground: "green",
    size: [80, 70],
    shapes: [
      ["yellow", circle(66, 14, 11)],
      ["black", "M22 0h5v80h-5zM6 9h37v4H6zM10 20h29v4H10zM8 4h3v5H8zM38 4h3v5h-3zM58 28h3v52h-3zM48 34h23v3H48z"],
      ["black", "M9 4Q30 30 50 33v2Q28 33 8 6z"],
      ["black", "M40 4q15 24 30 29l-1 2Q52 30 38 6z"],
    ],
  },
  palmettoinsurance: {
    bg: "garnet",
    size: [94, 90],
    shapes: [
      ["white", circle(13, 13, 13)],
      ["garnet", circle(8, 7, 11)],
      ...[-116, -84, -52, -18, 18, 52, 84, 116].map((angle) => ["white", frond(angle)] as const),
      ["white", "M50 42h8v42h7v6H43v-6h7z"],
    ],
  },
  vulnvault: {
    bg: "black",
    size: [60, 72],
    shapes: [
      ["white", "M10 30V22a20 20 0 0 1 40 0v8h-9V22a11 11 0 0 0-22 0v8z"],
      ["yellow", "M2 30h56v42H2z"],
      ["black", circle(30, 46, 6)],
      ["black", "M27 48h6l3 15H24z"],
    ],
  },
  "sc-economics": {
    bg: "yellow",
    size: [100, 72],
    shapes: [
      ["black", raisedHand(2, 16)],
      ["garnet", raisedHand(38, 0)],
      ["white", raisedHand(73, 20)],
    ],
  },
  shiftsync: {
    bg: "white",
    size: [72, 72],
    shapes: [
      ["black", circle(36, 36, 36)],
      ["yellow", circle(36, 36, 29)],
      ["black", "M34 9h4v7h-4zM34 56h4v7h-4zM9 34h7v4H9zM56 34h7v4h-7z"],
      ["garnet", "M33 17h6v22h-6zM33 33l18 10-3 5-18-10z"],
    ],
  },
  events: {
    bg: "green",
    size: [80, 78],
    shapes: [
      ["yellow", "M40 14a22 22 0 0 1 13 40q-3 3-3 8H30q0-5-3-8a22 22 0 0 1 13-40z"],
      ["black", "M30 64h20v4H30zM32 70h16v4H32zM36 76h8v2h-8z"],
      ["white", "M37 0h6v9h-6zM0 33h10v6H0zM70 33h10v6H70zM8 8l4-4 8 8-4 4zM72 8l-4-4-8 8 4 4z"],
    ],
  },
};
