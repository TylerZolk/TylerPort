"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { PICTURES } from "@/content/pictures";
import {
  EMAIL,
  GITHUB,
  INTRO,
  LINKEDIN,
  OPEN_TO,
  PROJECTS,
  ROLES,
  TOOLS,
} from "@/content/portfolio";
import type { Point } from "@/lib/crowd";
import { useCrowd } from "@/lib/useCrowd";
import CopyAddress from "./CopyAddress";
import Navbar, { type Section } from "./Navbar";
import Thumbnail from "./Thumbnail";
import styles from "./Stunt.module.css";

type Scene = { id: string; section: Section };

const SCENES: Scene[] = [
  { id: "home", section: "Tyler" },
  ...ROLES.map(({ id }) => ({ id, section: "Work" as const })),
  ...PROJECTS.map(({ id }) => ({ id, section: "Projects" as const })),
  { id: "skills", section: "Skills" },
  { id: "contact", section: "Contact" },
];

const sceneInUrl = () => {
  const id = window.location.hash.slice(1);
  return SCENES.some((scene) => scene.id === id) ? id : "home";
};

const middleOf = (element: Element): Point => {
  const box = element.getBoundingClientRect();
  return [box.x + box.width / 2, box.y + box.height / 2];
};

export default function Stunt() {
  const nav = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [id, setId] = useState("home");
  const { canvas, startFrom, ripple } = useCrowd(PICTURES[id], nav, panel);
  const index = SCENES.findIndex((scene) => scene.id === id);

  useEffect(() => {
    const follow = () => setId(sceneInUrl());
    follow();
    window.addEventListener("popstate", follow);
    window.addEventListener("hashchange", follow);
    return () => {
      window.removeEventListener("popstate", follow);
      window.removeEventListener("hashchange", follow);
    };
  }, []);

  const go = useCallback(
    (next: string, from: Point, how: "pushState" | "replaceState") => {
      if (next === id) return;
      startFrom(from);
      setId(next);
      window.history[how](null, "", next === "home" ? "/" : `/#${next}`);
    },
    [id, startFrom],
  );

  const step = useCallback(
    (by: 1 | -1, from: Point) => {
      const next = SCENES[(index + by + SCENES.length) % SCENES.length];
      go(next.id, from, "replaceState");
    },
    [go, index],
  );

  const pickFromNav = (href: string, event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    go(href.split("#")[1] ?? "home", middleOf(event.currentTarget), "pushState");
  };

  // The page doesn't scroll, so the wheel, arrow keys and swipes move through the pictures.
  useEffect(() => {
    let turned = 0;
    let rested = 0;
    const wheel = (event: WheelEvent) => {
      const card = panel.current;
      if (event.ctrlKey) return;
      if (card?.contains(event.target as Node) && card.scrollHeight > card.clientHeight) return;
      const now = performance.now();
      if (now < rested) return;
      // Firefox reports a mouse wheel in lines instead of pixels.
      const delta = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * 40 : event.deltaY;
      turned = Math.sign(delta) === Math.sign(turned) ? turned + delta : delta;
      if (Math.abs(turned) < 60) return;
      rested = now + 900;
      const by = turned > 0 ? 1 : -1;
      turned = 0;
      if (SCENES[index + by]) step(by, [event.clientX, event.clientY]);
    };
    const key = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "ArrowRight") step(1, [window.innerWidth, window.innerHeight / 2]);
      if (event.key === "ArrowLeft") step(-1, [0, window.innerHeight / 2]);
    };
    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
    };
  }, [index, step]);

  const press = useRef<Point | null>(null);
  const release = (event: PointerEvent) => {
    if (!press.current) return;
    const [x, y] = press.current;
    const [dx, dy] = [event.clientX - x, event.clientY - y];
    const moved = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    press.current = null;
    step(moved > 40 ? -1 : 1, [event.clientX, event.clientY]);
  };

  const picker = (items: { id: string; name: string }[], label: string) => (
    <div className={styles.picker} role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          title={item.name}
          aria-label={item.name}
          aria-current={item.id === id ? "true" : undefined}
          onClick={(event) => go(item.id, middleOf(event.currentTarget), "replaceState")}
        >
          <Thumbnail picture={PICTURES[item.id]} />
        </button>
      ))}
    </div>
  );

  const scene = (sceneId: string, children: ReactNode) => (
    <section key={sceneId} hidden={sceneId !== id}>
      {children}
    </section>
  );

  return (
    <main className={styles.stand}>
      <canvas
        ref={canvas}
        className={styles.crowd}
        aria-hidden="true"
        onPointerDown={(event) => {
          press.current = event.button === 0 ? [event.clientX, event.clientY] : null;
        }}
        onPointerMove={(event) => ripple([event.clientX, event.clientY])}
        onPointerUp={release}
        onPointerCancel={() => {
          press.current = null;
        }}
      />
      <Navbar ref={nav} current={SCENES[index].section} onPick={pickFromNav} />

      <div ref={panel} className={styles.panel} data-scene={id}>
        <div aria-live="polite">
          {scene(
            "home",
            <>
              <h1 className="visually-hidden">Tyler Zolkos</h1>
              <div className={styles.intro}>
                <p>{INTRO}</p>
                <p>{OPEN_TO}</p>
              </div>
              <button
                type="button"
                className={styles.start}
                onClick={(event) => go(ROLES[0].id, middleOf(event.currentTarget), "pushState")}
              >
                See my work
              </button>
            </>,
          )}
          {ROLES.map((role) =>
            scene(
              role.id,
              <>
                <h2>{role.title}</h2>
                <p className={styles.where}>
                  {role.org}, {role.when}
                </p>
                <ul>
                  {role.did.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </>,
            ),
          )}
          {PROJECTS.map((project) =>
            scene(
              project.id,
              <>
                <h2>{project.name}</h2>
                <p className={styles.where}>{project.kind}</p>
                {project.about.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                {project.stack && <p className={styles.stack}>{project.stack}</p>}
                {project.code && (
                  <a href={project.code} target="_blank" rel="noopener noreferrer">
                    See the code on GitHub
                  </a>
                )}
              </>,
            ),
          )}
          {scene(
            "skills",
            <>
              <h2>What I work with</h2>
              <dl>
                {TOOLS.map(({ kind, names }) => (
                  <div key={kind}>
                    <dt>{kind}</dt>
                    <dd>{names}</dd>
                  </div>
                ))}
              </dl>
            </>,
          )}
          {scene(
            "contact",
            <>
              <h2>Say hi</h2>
              <p>{OPEN_TO} I actually check my messages.</p>
              <a className={styles.email} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <p className={styles.ways}>
                <CopyAddress address={EMAIL} />
                <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </p>
            </>,
          )}
        </div>
        {SCENES[index].section === "Work" &&
          picker(
            ROLES.map((role) => ({ id: role.id, name: `${role.title}, ${role.org}` })),
            "Jobs",
          )}
        {SCENES[index].section === "Projects" && picker(PROJECTS, "Projects")}
      </div>
    </main>
  );
}
