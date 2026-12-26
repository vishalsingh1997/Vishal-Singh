"use client";
import { useEffect, useRef } from "react";

export default function SiteBackground() {
  const glow = useRef(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const move = (event) => {
      if (!glow.current || media.matches) return;
      glow.current.style.setProperty("--pointer-x", `${event.clientX}px`);
      glow.current.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div className="site-background" ref={glow} aria-hidden="true"><div className="grid-base" /><div className="grid-glow" /></div>;
}
