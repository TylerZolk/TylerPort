import { CARDS, cardColor, type Card, type Picture } from "@/content/pictures";

const NAMES = Object.keys(CARDS) as Card[];
const COLORS = NAMES.map((name) => CARDS[name]);

// Nobody holds their card at quite the same angle, so each colour has four shades.
const SHADES = NAMES.map((name) =>
  [0, 1, 2, 3].map((step) => {
    const light = name === "black" ? 1 + step * 0.35 : 1 - step * 0.035;
    return `rgb(${CARDS[name].map((v) => Math.min(255, Math.round(v * light))).join(" ")})`;
  }),
);

const FLIP = 360;
const DETAIL = 4;
const NEVER = -1e9;

/** Part of the canvas a picture may use, in CSS pixels. */
export type Region = { left: number; top: number; right: number; bottom: number };
export type Point = readonly [x: number, y: number];

/** A stadium stand where every seat holds up a coloured card. */
export class Crowd {
  private context: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private card = 10;
  private columns = 0;
  private rows = 0;
  private from = new Uint8Array();
  private to = new Uint8Array();
  private flipAt = new Float64Array();
  private quirk = new Uint8Array();
  private frame = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private lettering: string,
    private still: boolean,
  ) {
    this.context = canvas.getContext("2d")!;
    this.resize();
  }

  /** Reseat the crowd. Call `show` afterwards to hold a picture up again. */
  resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    this.canvas.width = Math.round(this.width * ratio);
    this.canvas.height = Math.round(this.height * ratio);
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.card = Math.max(5, this.width / 144);
    this.columns = Math.ceil(this.width / this.card);
    this.rows = Math.ceil(this.height / this.card);
    const seats = this.columns * this.rows;
    this.quirk = Uint8Array.from({ length: seats }, () => Math.random() * 256);
    this.flipAt = new Float64Array(seats).fill(NEVER);
    this.from = new Uint8Array(seats).fill(NAMES.indexOf("white"));
    this.to = this.from.slice();
  }

  /** Flip to a new picture in a wave that starts at `origin`, or straight away without one. */
  show(picture: Picture, region: Region, origin: Point | null) {
    const next = this.plan(picture, region);
    const now = performance.now();
    const instant = this.still || origin === null;
    const [x, y] = origin ?? [0, 0];
    for (let seat = 0; seat < next.length; seat++) {
      if (now > this.flipAt[seat] + FLIP / 2) this.from[seat] = this.to[seat];
      if (instant) {
        this.flipAt[seat] = NEVER;
        continue;
      }
      const away = Math.hypot(
        (seat % this.columns) - x / this.card,
        Math.floor(seat / this.columns) - y / this.card,
      );
      const delay = away * 8 + (this.quirk[seat] & 63) * 2;
      // A few people are always late.
      const late = this.quirk[seat] === 7 && Math.random() < 0.4;
      this.flipAt[seat] = now + delay + (late ? 1300 : 0);
    }
    this.to = next;
    this.play();
  }

  /** Flutter the cards around a point without changing the picture. */
  ripple([x, y]: Point) {
    if (this.still) return;
    const column = Math.floor(x / this.card);
    const row = Math.floor(y / this.card);
    const now = performance.now();
    for (let r = Math.max(0, row - 3); r <= Math.min(this.rows - 1, row + 3); r++) {
      for (let c = Math.max(0, column - 3); c <= Math.min(this.columns - 1, column + 3); c++) {
        const seat = r * this.columns + c;
        if (Math.hypot(r - row, c - column) > 3.2 || now < this.flipAt[seat] + 700) continue;
        this.from[seat] = this.to[seat];
        this.flipAt[seat] = now + Math.random() * 90;
      }
    }
    this.play();
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private play() {
    if (!this.frame) this.frame = requestAnimationFrame(this.draw);
  }

  private draw = (now: number) => {
    const { context, card, columns } = this;
    context.fillStyle = "#2b2321";
    context.fillRect(0, 0, this.width, this.height);
    const size = card - Math.min(1.5, card * 0.16);
    let moving = false;
    for (let seat = 0; seat < this.to.length; seat++) {
      const progress = (now - this.flipAt[seat]) / FLIP;
      let color = this.to[seat];
      let open = 1;
      if (progress < 1) {
        moving = true;
        if (progress < 0.5) color = this.from[seat];
        if (progress > 0) open = Math.abs(Math.cos(Math.PI * progress));
      }
      const quirk = this.quirk[seat];
      const height = size * open;
      context.fillStyle = SHADES[color][quirk & 3];
      context.fillRect(
        (seat % columns) * card + ((quirk >> 2) & 1) * 0.8,
        Math.floor(seat / columns) * card + (card - height) / 2 + ((quirk >> 3) & 1) * 0.8,
        size,
        height,
      );
    }
    this.frame = moving ? requestAnimationFrame(this.draw) : 0;
  };

  /** Work out which colour each seat needs by drawing the picture small and sampling it. */
  private plan(picture: Picture, region: Region): Uint8Array<ArrayBuffer> {
    const { columns, rows, card } = this;
    const sheet = document.createElement("canvas");
    sheet.width = columns * DETAIL;
    sheet.height = rows * DETAIL;
    const pen = sheet.getContext("2d", { willReadFrequently: true })!;
    pen.fillStyle = cardColor(picture.bg);
    pen.fillRect(0, 0, sheet.width, sheet.height);
    pen.scale(DETAIL, DETAIL);

    const box = {
      x: Math.ceil(region.left / card),
      y: Math.ceil(region.top / card),
      width: Math.floor((region.right - region.left) / card),
      height: Math.floor((region.bottom - region.top) / card),
    };
    if (picture.shapes && picture.size) this.drawShapes(pen, picture, box);
    if (picture.words) this.drawWords(pen, picture.words, box);

    const pixels = pen.getImageData(0, 0, sheet.width, sheet.height).data;
    const plan = new Uint8Array(columns * rows);
    const votes = new Uint8Array(NAMES.length);
    for (let seat = 0; seat < plan.length; seat++) {
      votes.fill(0);
      const left = (seat % columns) * DETAIL;
      const top = Math.floor(seat / columns) * DETAIL;
      for (let i = 0; i < DETAIL * DETAIL; i++) {
        const at = ((top + Math.floor(i / DETAIL)) * sheet.width + left + (i % DETAIL)) * 4;
        const vote = COLORS.findIndex(
          (color) =>
            Math.abs(color[0] - pixels[at]) +
              Math.abs(color[1] - pixels[at + 1]) +
              Math.abs(color[2] - pixels[at + 2]) <
            24,
        );
        if (vote >= 0) votes[vote]++;
      }
      const most = Math.max(...votes);
      // Every sample can land on a blended edge. Copy the neighbour when that happens.
      plan[seat] = most ? votes.indexOf(most) : seat ? plan[seat - 1] : 0;
    }
    return plan;
  }

  private drawShapes(
    pen: CanvasRenderingContext2D,
    { size, shapes, ground }: Picture,
    box: { x: number; y: number; width: number; height: number },
  ) {
    const [width, height] = size!;
    const scale = Math.min(box.width / width, box.height / height);
    const x = box.x + (box.width - width * scale) / 2;
    const y = box.y + (box.height - height * scale) / 2;
    pen.save();
    pen.translate(x, y);
    pen.scale(scale, scale);
    for (const [card, path] of shapes!) {
      pen.fillStyle = cardColor(card);
      pen.fill(new Path2D(path));
    }
    pen.restore();
    if (ground) {
      pen.fillStyle = cardColor(ground);
      pen.fillRect(0, Math.floor(y + height * scale), this.columns, this.rows);
    }
  }

  private drawWords(
    pen: CanvasRenderingContext2D,
    words: NonNullable<Picture["words"]>,
    box: { x: number; y: number; width: number; height: number },
  ) {
    const gap = 3;
    pen.font = `100px ${this.lettering}`;
    const measured = words.map(([card, text]) => {
      const m = pen.measureText(text);
      return {
        card,
        text,
        left: m.actualBoundingBoxLeft,
        up: m.actualBoundingBoxAscent,
        width: m.actualBoundingBoxLeft + m.actualBoundingBoxRight,
        height: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
      };
    });
    // Fill the space, but never stretch a letter far past its natural height.
    const space = (box.height - gap * (words.length - 1)) / words.length;
    const tallest = Math.min(...measured.map((w) => (box.width / w.width) * w.height * 1.6));
    const height = Math.min(space, tallest);
    let y = box.y + (box.height - height * words.length - gap * (words.length - 1)) / 2;
    for (const word of measured) {
      const width = Math.min(box.width, (height / word.height) * word.width * 1.7);
      pen.save();
      pen.translate(box.x + (box.width - width) / 2, y);
      pen.scale(width / word.width, height / word.height);
      pen.fillStyle = cardColor(word.card);
      pen.fillText(word.text, word.left, word.up);
      pen.restore();
      y += height + gap;
    }
  }
}
