import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import Lanyard from "@/components/Lanyard";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
    <section id="home" className="wrap home-page portfolio-section">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> FULL STACK DEVELOPER <span className="eyebrow-line" /> BASED IN INDIA</div>
          <p className="hero-kicker">Hello, I’m Vishal <span>✳</span></p>
          <h1>Turning ideas<br />into <span className="hero-italic">digital</span><br /><span className="accent">experiences.</span></h1>
          <p className="hero-description">I build thoughtful, high-performance websites and applications with Next.js, the MERN stack and Shopify—from the first pixel to the last line of code.</p>
          <div className="hero-actions"><Link href="/#work" className="button button-primary">EXPLORE MY WORK <ArrowUpRight size={17} /></Link><Link href="/assets/cv/vishal-singh-resume-01-12-2026.pdf" target="_blank" rel="noopener noreferrer" className="button button-outline">DOWNLOAD CV <Download size={16} /></Link></div>
          <div className="hero-social"><span>FIND ME ON</span><a href="https://github.com/vishalsingh1997" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href="https://www.linkedin.com/in/vishal-singh-56a9051b5/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href="mailto:vishal1997official@gmail.com" aria-label="Email"><Mail size={18}/></a><span className="hero-social-line" /></div>
        </div>
        <Lanyard />
      </section>
      <section className="home-stats" aria-label="Portfolio statistics"><div><strong>28</strong><span>PROJECTS<br />COMPLETED</span></div><div><strong>16</strong><span>TECHNOLOGIES<br />MASTERED</span></div><div><strong>500</strong><span>CODE<br />COMMITS</span></div></section>
      <section className="home-bottom"><div><span className="small-label">WHAT I DO</span><p>Good ideas deserve<br /><em>great execution.</em></p></div><p className="home-bottom-copy">From responsive interfaces to full stack applications and custom storefronts, I bring useful ideas to life on the web.</p><Link href="/#services" className="round-arrow" aria-label="Explore services"><ArrowDownRight size={22}/></Link></section>
    </section>
    <Services />
    <Work />
    <Resume />
    <Contact />
    </>
  );
}
