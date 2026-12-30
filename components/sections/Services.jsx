"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Code2, Database, ExternalLink, Layers3, PenTool, Search, Server, ShoppingBag, Smartphone, Sparkles } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import { BentoGrid } from "@/components/ui/bento-grid";
import { DraggableCardBody, DraggableCardContainer } from "@/components/ui/draggable-card";

const serviceGroups = [
  { id: "web", num: "01", eyebrow: "INTERFACES / ENGINEERING", title: "Web Development", description: "Fast, responsive websites and full-stack applications built around your ideas and your users.", offerings: ["Frontend Development", "Full Stack Web Development"], project: { id: "03", name: "Indoor Navigation" } },
  { id: "saas", num: "02", eyebrow: "PRODUCTS / OPERATIONS", title: "SaaS & Dashboards", description: "Turn complex workflows into useful products, with dashboards and workspaces that make sense.", offerings: ["SaaS Applications", "Dashboards & Admin Panels"], project: { id: "01", name: "Invoxci" } },
  { id: "api", num: "03", eyebrow: "SYSTEMS / INTEGRATIONS", title: "API & Backend", description: "Connect your product with dependable APIs, authentication, databases, and integrations.", offerings: ["API & Backend Development"], project: { id: "06", name: "Coworking API" } },
  { id: "mobile", num: "04", eyebrow: "MOBILE / EXPERIENCES", title: "Mobile Apps", description: "Thoughtful mobile experiences built with React Native and Expo, from first screen to working app.", offerings: ["React Native App Development"], project: { id: "04", name: "CalcOrbit" } },
  { id: "commerce", num: "05", eyebrow: "CONTENT / COMMERCE", title: "WordPress & Shopify", description: "Flexible websites and storefronts that help your business present, publish, and sell.", offerings: ["WordPress Development", "Shopify Development"], project: { id: "09", name: "Dotzoo" } },
  { id: "design", num: "06", eyebrow: "DESIGN / DISCOVERY", title: "Design & SEO", description: "Shape your ideas with clear mockups and help people discover your website through search.", offerings: ["Figma Design & Mockups", "SEO"], project: null },
];

function ServiceVisual({ type }) {
  if (type === "web") return <div className="service-art service-art-web" aria-hidden="true"><div className="art-browser"><div className="art-browser-bar"><i /><i /><i /><span>your-idea.dev</span></div><div className="art-web-body"><div className="art-web-copy"><span className="art-kicker">BUILD SOMETHING</span><b>From idea<br /><em>to interface.</em></b><div className="art-fake-button" /></div><div className="art-web-window"><Code2 size={26}/><span /><span /><span /></div></div></div><span className="art-float art-web-float"><Check size={13}/> RESPONSIVE</span></div>;
  if (type === "saas") return <div className="service-art service-art-saas" aria-hidden="true"><div className="art-dashboard"><div className="art-dash-sidebar"><Layers3 size={17}/><i/><i/><i/></div><div className="art-dash-content"><div className="art-dash-heading"><b>Overview</b><span>↗</span></div><div className="art-metrics"><div><small>WORKSPACE</small><b>All in one</b></div><div><small>ACTIVITY</small><b>↗ Growing</b></div></div><div className="art-chart"><span/><span/><span/><span/><span/><span/><span/><span/></div></div></div></div>;
  if (type === "api") return <div className="service-art service-art-api" aria-hidden="true"><div className="art-api-nodes"><div><Code2 size={21}/><span>APP</span></div><span className="art-api-line"/><div className="art-api-main"><Server size={25}/><span>API</span></div><span className="art-api-line"/><div><Database size={21}/><span>DATA</span></div></div><span className="art-api-badge"><span/> CONNECTED</span></div>;
  if (type === "mobile") return <div className="service-art service-art-mobile" aria-hidden="true"><div className="art-mobile-orbit"/><div className="art-phone"><div className="art-phone-notch"/><div className="art-phone-top"><span>9:41</span><span>•••</span></div><div className="art-phone-greeting">Hello there <Sparkles size={12}/></div><div className="art-phone-panel"><span>YOUR SPACE</span><b>Made for<br/>your day.</b></div><div className="art-phone-tiles"><i/><i/><i/></div></div><span className="art-float art-mobile-float"><Smartphone size={13}/> iOS / ANDROID</span></div>;
  if (type === "commerce") return <div className="service-art service-art-commerce" aria-hidden="true"><div className="art-store"><div className="art-store-nav"><span>YOUR BRAND</span><span>— &nbsp; •</span></div><div className="art-store-copy"><small>MADE FOR YOU</small><b>Good things<br/><em>live here.</em></b><span>EXPLORE ↗</span></div><div className="art-store-product"><ShoppingBag size={29}/></div></div><span className="art-float art-commerce-float"><Check size={13}/> READY TO GROW</span></div>;
  return <div className="service-art service-art-design" aria-hidden="true"><div className="art-design-board"><div className="art-design-toolbar"><span/><span/><span/><PenTool size={14}/></div><div className="art-design-content"><div className="art-wireframe"><i/><i/><i/><i/></div><div className="art-design-arrow">→</div><div className="art-finished"><span/><b>Thoughtful<br/>by design.</b><i/></div></div></div><span className="art-float art-design-float"><Search size={13}/> MADE TO BE FOUND</span></div>;
}

function ServiceContent({ service }) {
  return <>
    <div className="service-showcase-top"><span>{service.num} / 06</span><span className="service-showcase-star">✳</span></div>
    <ServiceVisual type={service.id}/>
    <div className="service-showcase-copy"><span className="small-label">{service.eyebrow}</span><h3>{service.title}</h3><p>{service.description}</p><div className="service-offerings">{service.offerings.map((offering) => <span key={offering}>{offering}</span>)}</div></div>
    <div className="service-showcase-actions"><Link href="/#contact" className="service-discuss" aria-label={`Discuss ${service.title}`}>DISCUSS THIS SERVICE <ArrowUpRight size={15}/></Link>{service.project && <Link href={`/#project-${service.project.id}`} className="service-related" aria-label={`View ${service.project.name} project`}>VIEW {service.project.name.toUpperCase()} <ExternalLink size={13}/></Link>}</div>
  </>;
}

function updateSpotlight(event) {
  if (event.pointerType === "touch") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--service-pointer-x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--service-pointer-y", `${event.clientY - bounds.top}px`);
}

function MobileServices() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const changeCard = (step) => { setDirection(step); setCurrent((index) => (index + step + serviceGroups.length) % serviceGroups.length); };
  const service = serviceGroups[current];
  return <DraggableCardContainer className="services-mobile">
    <div className="services-mobile-heading"><span>SWIPE TO EXPLORE</span><span aria-hidden="true">← &nbsp; →</span></div>
    <div className="services-mobile-stage" aria-live="polite" aria-atomic="true"><AnimatePresence mode="wait" initial={false} custom={direction}>
      <DraggableCardBody key={service.num} className={`service-showcase-card service-showcase-${service.id} services-mobile-card`} direction={direction} onSwipe={changeCard}><ServiceContent service={service}/></DraggableCardBody>
    </AnimatePresence></div>
    <div className="services-mobile-controls"><span className="services-mobile-count">{service.num} <span>/</span> 06</span><div className="services-mobile-buttons"><button type="button" onClick={() => changeCard(-1)} aria-label="Previous service"><ArrowLeft size={19}/></button><button type="button" onClick={() => changeCard(1)} aria-label="Next service"><ArrowRight size={19}/></button></div></div>
  </DraggableCardContainer>;
}

export default function Services() {
  const reduceMotion = useReducedMotion();
  return <section id="services" className="wrap page-space portfolio-section"><PageIntro index="01" label="WHAT I DO" title="Ideas meet" accent="execution" description="From the first sketch to the finished product, I help bring useful digital experiences to life." action={{ href: "/#contact", label: "START A PROJECT" }} />
    <BentoGrid aria-label="Services" className="services-grid services-showcase-grid">{serviceGroups.map((service, index) => <motion.article key={service.id} className={`service-showcase-card service-showcase-${service.id}`} onPointerMove={updateSpotlight} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.4, delay: reduceMotion ? 0 : (index % 3) * 0.05 }}><ServiceContent service={service}/></motion.article>)}</BentoGrid>
    <MobileServices/>
    <div className="page-bottom-cta"><p>Have an idea in mind? <em>Let’s build it.</em></p><Link href="/#contact" className="button button-primary">LET’S TALK <ArrowUpRight size={16}/></Link></div>
  </section>;
}
