"use client";
import { useCallback, useEffect, useRef, type RefObject } from "react";
import type { Picture } from "@/content/pictures";
import { Crowd, type Point, type Region } from "./crowd";

/** The best free space for a picture, either beside the info card or above it. */
function freeSpace(nav: DOMRect, panel: DOMRect, picture: Picture): Region {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const edge = width < 700 ? 14 : 44;
  const top = nav.bottom + (width < 700 ? 16 : 28);
  const above = { left: edge, right: width - edge, top, bottom: panel.top - edge * 0.7 };
  const beside = { left: panel.right + edge, right: width - edge, top, bottom: height - edge };
  if (picture.wide && above.bottom - top > 220) return above;

  const shape = picture.size ? picture.size[0] / picture.size[1] : 1.2;
  const fit = (r: Region) => Math.min((r.right - r.left) / shape, r.bottom - r.top);
  return fit(above) > fit(beside) * 1.3 ? above : beside;
}

export function useCrowd(
  picture: Picture,
  nav: RefObject<HTMLElement | null>,
  panel: RefObject<HTMLElement | null>,
) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const crowd = useRef<Crowd | null>(null);
  const origin = useRef<Point | null>(null);
  const holding = useRef(picture);

  const hold = useCallback(
    (from: Point | null) => {
      if (!crowd.current || !nav.current || !panel.current) return;
      const region = freeSpace(
        nav.current.getBoundingClientRect(),
        panel.current.getBoundingClientRect(),
        holding.current,
      );
      crowd.current.show(holding.current, region, from);
    },
    [nav, panel],
  );

  useEffect(() => {
    let live = true;
    const element = canvas.current!;
    const lettering = getComputedStyle(element).getPropertyValue("--font-stunt");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      crowd.current?.resize();
      hold(null);
    };
    document.fonts
      .load(`100px ${lettering}`)
      .catch(() => {})
      .then(() => {
        if (!live) return;
        crowd.current = new Crowd(element, lettering, still);
        hold([0, window.innerHeight / 2]);
      });
    window.addEventListener("resize", resize);
    return () => {
      live = false;
      window.removeEventListener("resize", resize);
      crowd.current?.stop();
      crowd.current = null;
    };
  }, [hold]);

  useEffect(() => {
    if (holding.current === picture) return;
    holding.current = picture;
    hold(origin.current ?? [window.innerWidth / 2, window.innerHeight]);
    origin.current = null;
  }, [picture, hold]);

  return {
    canvas,
    /** Where the next wave should start. */
    startFrom: useCallback((point: Point) => {
      origin.current = point;
    }, []),
    ripple: useCallback((point: Point) => crowd.current?.ripple(point), []),
  };
}
