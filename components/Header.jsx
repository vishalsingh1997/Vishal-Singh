"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = [
  { name: "Home", id: "home" },
  { name: "Services", id: "services" },
  { name: "Work", id: "work" },
  { name: "Resume", id: "resume" },
  { name: "Contact", id: "contact" },
];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const updateActive = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const threshold = 140;
        let current = "home";
        for (const { id } of links) {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= threshold) current = id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) current = "contact";
        setActive(current);
        frame = 0;
      });
    };
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("hashchange", updateActive);
    updateActive();
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("hashchange", updateActive);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const dismissOnOutsidePress = (event) => {
      if (!menuRef.current?.contains(event.target) && !toggleRef.current?.contains(event.target)) setOpen(false);
    };
    const dismissOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismissOnOutsidePress);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsidePress);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch {}
  };
  const navigate = (id) => { setOpen(false); setActive(id); };
  return (
    <header className="header wrap">
      <Link href="/#home" onClick={() => navigate("home")} className="brand" aria-label="Vishal Singh home"><span className="brand-mark">V<span>✳</span></span><span className="brand-name">VISHAL SINGH<small>DESIGN / DEVELOPMENT</small></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map((link) => <Link className={active === link.id ? "nav-link active" : "nav-link"} href={`/#${link.id}`} onClick={() => navigate(link.id)} key={link.id} aria-current={active === link.id ? "location" : undefined}>{link.name}</Link>)}</nav>
      <div className="header-actions">
        <button className="theme-toggle icon-button" type="button" onClick={toggleTheme} aria-label="Toggle light and dark mode"><Sun className="theme-sun" size={18} /><Moon className="theme-moon" size={18} /></button>
        <Link className="header-contact" href="/#contact" onClick={() => navigate("contact")}>LET’S TALK <ArrowUpRight size={15} /></Link>
        <button ref={toggleRef} className="menu-toggle icon-button" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
      {open && <nav ref={menuRef} id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{links.map((link) => <Link href={`/#${link.id}`} key={link.id} onClick={() => navigate(link.id)} aria-current={active === link.id ? "location" : undefined}>{link.name}<ArrowUpRight size={16} /></Link>)}</nav>}
    </header>
  );
}
