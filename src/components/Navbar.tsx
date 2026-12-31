import Link from "next/link";
import type { MouseEvent, Ref } from "react";
import { PROJECTS, ROLES } from "@/content/portfolio";
import styles from "./Navbar.module.css";

const LINKS = [
  { label: "Tyler", href: "/" },
  { label: "Work", href: `/#${ROLES[0].id}` },
  { label: "Projects", href: `/#${PROJECTS[0].id}` },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
] as const;

export type Section = (typeof LINKS)[number]["label"];

export default function Navbar({
  current,
  onPick,
  ref,
}: {
  current?: Section;
  onPick?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
  ref?: Ref<HTMLElement>;
}) {
  return (
    <nav ref={ref} className={styles.nav} aria-label="Main">
      {LINKS.map(({ label, href }) => (
        <Link
          key={label}
          href={href}
          aria-current={label === current ? "page" : undefined}
          onClick={(event) => {
            const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
            if (!newTab) onPick?.(href, event);
          }}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
