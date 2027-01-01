"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

function AnimatedStat({ value, suffix = "", label, index, inView, reduceMotion }) {
  const numberRef = useRef(null);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;
    if (reduceMotion) {
      element.textContent = `${value}${suffix}`;
      return;
    }
    if (!inView) return;

    element.textContent = `0${suffix}`;
    const animation = animate(0, value, {
      duration: 1.6,
      delay: index * 0.08,
      ease: "easeOut",
      onUpdate: (latest) => { element.textContent = `${Math.round(latest)}${suffix}`; },
    });
    return () => animation.stop();
  }, [inView, index, reduceMotion, suffix, value]);

  return <div><strong><span className="sr-only">{value}{suffix}</span><span ref={numberRef} aria-hidden="true">{value}{suffix}</span></strong><span>{label}</span></div>;
}

export default function HomeStats({ skillCount }) {
  const statsRef = useRef(null);
  const inView = useInView(statsRef, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const stats = [
    { value: 30, suffix: "+", label: <>PROJECTS<br />COMPLETED</> },
    { value: skillCount, label: <>SKILLS &amp;<br />TOOLS</> },
    { value: 750, suffix: "+", label: <>CODE<br />COMMITS</> },
    { value: 4, suffix: "+", label: <>YEARS OF<br />EXPERIENCE</> },
  ];

  return <section ref={statsRef} className="home-stats" aria-label="Portfolio statistics">{stats.map((stat, index) => <AnimatedStat key={index} {...stat} index={index} inView={inView} reduceMotion={reduceMotion} />)}</section>;
}
