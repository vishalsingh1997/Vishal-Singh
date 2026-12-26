"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Layers3, PenTool, Search, ShoppingBag, Globe2, Cloud, Server, LayoutDashboard, Smartphone } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import { BentoGrid } from "@/components/ui/bento-grid";
import { DraggableCardBody, DraggableCardContainer } from "@/components/ui/draggable-card";
import { services } from "@/lib/services-data";

const icons = { frontend: Code2, fullstack: Layers3, wordpress: Globe2, shopify: ShoppingBag, seo: Search, design: PenTool, saas: Cloud, api: Server, dashboard: LayoutDashboard, mobile: Smartphone };

function ServiceContent({ service }) {
  const Icon = icons[service.icon];
  return <>
    <div className="service-top"><span className="service-number">{service.num} / {String(services.length).padStart(2, "0")}</span><Link href="/#contact" className="service-arrow" aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={19}/></Link></div>
    <div className="service-visual"><div className="service-icon"><Icon size={30} strokeWidth={1.35}/></div><span className="service-orbit orbit-one" /><span className="service-orbit orbit-two" /><span className="service-plus">✳</span></div>
    <div className="service-copy"><span className="small-label">{service.detail}</span><h3>{service.title}</h3><p>{service.description}</p></div>
  </>;
}

function MobileServices() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const changeCard = (step) => {
    setDirection(step);
    setCurrent((index) => (index + step + services.length) % services.length);
  };
  const service = services[current];

  return <DraggableCardContainer className="services-mobile">
    <div className="services-mobile-heading"><span>SWIPE TO EXPLORE</span><span aria-hidden="true">← &nbsp; →</span></div>
    <div className="services-mobile-stage" aria-live="polite" aria-atomic="true">
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <DraggableCardBody key={service.num} className={`service-card service-card-${current + 1} services-mobile-card`} direction={direction} onSwipe={changeCard}>
          <ServiceContent service={service} />
        </DraggableCardBody>
      </AnimatePresence>
    </div>
    <div className="services-mobile-controls">
      <span className="services-mobile-count">{String(current + 1).padStart(2, "0")} <span>/</span> {String(services.length).padStart(2, "0")}</span>
      <div className="services-mobile-buttons"><button type="button" onClick={() => changeCard(-1)} aria-label="Previous service"><ArrowLeft size={19} /></button><button type="button" onClick={() => changeCard(1)} aria-label="Next service"><ArrowRight size={19} /></button></div>
    </div>
  </DraggableCardContainer>;
}

export default function Services() {
  return <section id="services" className="wrap page-space portfolio-section"><PageIntro index="01" label="WHAT I DO" title="Ideas meet" accent="execution" description="From the first sketch to the finished product, I help bring useful digital experiences to life." action={{ href: "/#contact", label: "START A PROJECT" }} />
    <BentoGrid aria-label="Services" className="services-grid">
      {services.map((service, index) => <motion.article key={service.num} className={`service-card service-card-${index + 1}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.4, delay: (index % 3) * 0.04 }}><ServiceContent service={service} /></motion.article>)}
    </BentoGrid>
    <MobileServices />
    <div className="page-bottom-cta"><p>Have an idea in mind? <em>Let’s build it.</em></p><Link href="/#contact" className="button button-primary">LET’S TALK <ArrowUpRight size={16}/></Link></div>
  </section>;
}
