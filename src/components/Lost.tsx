"use client";
import Link from "next/link";
import { useRef } from "react";
import { PICTURES } from "@/content/pictures";
import { useCrowd } from "@/lib/useCrowd";
import Navbar from "./Navbar";
import styles from "./Stunt.module.css";

export default function Lost() {
  const nav = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { canvas, ripple } = useCrowd(PICTURES.lost, nav, panel);

  return (
    <main className={styles.stand}>
      <canvas
        ref={canvas}
        className={styles.crowd}
        aria-hidden="true"
        onPointerMove={(event) => ripple([event.clientX, event.clientY])}
      />
      <Navbar ref={nav} />
      <div ref={panel} className={styles.panel}>
        <section>
          <h2>There&rsquo;s no page here</h2>
          <p>The link might be old, or it has a typo.</p>
          <Link href="/">Go to the home page</Link>
        </section>
      </div>
    </main>
  );
}
