"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

const swingSpring = { type: "spring", stiffness: 24, damping: 4.5, mass: 1, restDelta: 0.1 };
const badgeSkills = ["MERN", "Next.js", "React JS", "CI/CD", "Git", "Node.js", "Express.js", "MongoDB", "WordPress", "Shopify"];

export default function Lanyard() {
  const [flipped, setFlipped] = useState(false);
  const x = useMotionValue(-48);
  const y = useMotionValue(-620);
  const lastNudge = useRef(0);
  const dragging = useRef(false);
  const rotate = useTransform(x, [-100, 100], [-11, 11]);
  const reduceMotion = useReducedMotion();
  const leftStrap = useTransform([x, y], ([dx, dy]) => `M84 -10 C73 65 ${75 + dx * 0.5} ${120 + dy * 0.5} ${102 + dx} ${209 + dy}`);
  const rightStrap = useTransform([x, y], ([dx, dy]) => `M136 -10 C147 65 ${145 + dx * 0.5} ${120 + dy * 0.5} ${118 + dx} ${209 + dy}`);

  useEffect(() => {
    if (reduceMotion) {
      x.jump(0);
      y.jump(0);
      return;
    }

    const drop = animate(y, 0, { type: "spring", stiffness: 65, damping: 12, mass: 1 });
    const swing = animate(x, 0, swingSpring);
    return () => { drop.stop(); swing.stop(); };
  }, [reduceMotion, x, y]);

  function nudge(direction = 1) {
    const now = Date.now();
    if (reduceMotion || dragging.current || now - lastNudge.current < 450) return;
    lastNudge.current = now;
    animate(x, 0, { ...swingSpring, velocity: direction * 330 });
  }

  return (
    <div className="lanyard-scene">
      <div className="lanyard-halo" aria-hidden="true" />
      <svg className="lanyard-strap" viewBox="0 0 220 233" fill="none" aria-hidden="true"><motion.path d={leftStrap} /><motion.path d={rightStrap} /><motion.path className="strap-detail" d={leftStrap} /><motion.path className="strap-detail" d={rightStrap} /></svg>
      <motion.button type="button" className="lanyard-card-wrap" aria-label={flipped ? "Flip badge to show front" : "Flip badge to show back"} aria-pressed={flipped} onTap={() => setFlipped((value) => !value)} onPointerEnter={(event) => { if (event.pointerType === "mouse") nudge(event.movementX < 0 ? -1 : 1); }} onWheel={(event) => nudge(event.deltaY < 0 ? -1 : 1)} onDragStart={() => { dragging.current = true; x.stop(); y.stop(); }} onDragEnd={() => { dragging.current = false; }} style={{ x, y, rotate }} drag={!reduceMotion} dragSnapToOrigin dragConstraints={{ left: -80, right: 80, top: -25, bottom: 40 }} dragElastic={0.2} dragTransition={{ bounceStiffness: 55, bounceDamping: 9, power: 0.2 }}>
        <div className="lanyard-clip" aria-hidden="true"><span /></div>
        <div className="badge-perspective">
          <motion.div className="badge-flipper" initial={false} animate={{ rotateY: flipped ? 180 : 0 }} transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 24 }}>
            <div className="lanyard-card badge-front" aria-hidden={flipped}>
              <div className="badge-top"><span>V / S</span><span>DEVELOPER ID <i>✳</i></span></div>
              <div className="badge-photo"><Image src="/assets/projects/vissu.png" alt="Portrait of Vishal Singh" fill sizes="184px" priority /></div>
              <div className="badge-bottom"><span className="badge-caption">FULL STACK DEVELOPER</span><strong>Vishal Singh<span>.</span></strong><p className="badge-experience">4+ YEARS OF EXPERIENCE</p><div className="badge-meta"><span>NEW DELHI, INDIA</span><span>✳ 2022 — NOW</span></div></div>
            </div>
            <div className="lanyard-card badge-back" aria-hidden={!flipped}>
              <div className="badge-top"><span>V / S</span><span>ABOUT ME <i>✳</i></span></div>
              <div className="badge-back-copy"><span className="badge-caption">BUILDING FOR THE WEB</span><strong>Ideas into<br /><em>impact.</em></strong><p>Thoughtful websites and applications, built from the first pixel to the last line of code.</p><div className="badge-back-tags">{badgeSkills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
              <div className="badge-meta"><span>NEW DELHI, INDIA</span><span>✳ VISHAL SINGH</span></div>
            </div>
          </motion.div>
        </div>
      </motion.button>
      <div className="lanyard-hint" aria-hidden="true">DRAG TO MOVE <span> / </span> TAP TO FLIP</div>
    </div>
  );
}
