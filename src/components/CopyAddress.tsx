"use client";
import { useEffect, useState } from "react";

type State = "ready" | "copied" | "failed";

const LABELS: Record<State, string> = {
  ready: "Copy email",
  copied: "Email copied",
  failed: "Couldn’t copy. Select it instead.",
};

export default function CopyAddress({
  address,
  className,
}: {
  address: string;
  className?: string;
}) {
  const [state, setState] = useState<State>("ready");

  useEffect(() => {
    if (state === "ready") return;
    const timer = setTimeout(() => setState("ready"), 3000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button type="button" className={className} onClick={copy}>
      <span aria-live="polite">{LABELS[state]}</span>
    </button>
  );
}
