"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Layers3, PenTool, Search, ShoppingBag, Globe2 } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import { BentoGrid } from "@/components/ui/bento-grid";
import { services } from "@/lib/services-data";

const icons = [Code2, Layers3, Globe2, ShoppingBag, Search, PenTool];
const details = ["INTERFACES / RESPONSIVE", "FRONTEND / BACKEND", "CUSTOM / CONTENT", "COMMERCE / STORES", "VISIBILITY / GROWTH", "WIREFRAMES / DESIGN"];
export default function Services() {
  return <section id="services" className="wrap page-space portfolio-section"><PageIntro index="01" label="WHAT I DO" title="Ideas meet" accent="execution" description="From the first sketch to the finished product, I help bring useful digital experiences to life." action={{ href: "/#contact", label: "START A PROJECT" }} />
    <BentoGrid aria-label="Services" className="services-grid">
      {services.map((service, index) => { const Icon = icons[index]; return <motion.article key={service.num} className={`service-card service-card-${index + 1}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.4, delay: index * 0.04 }}>
        <div className="service-top"><span className="service-number">{service.num} / 06</span><Link href="/#contact" className="service-arrow" aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={19}/></Link></div>
        <div className="service-visual"><div className="service-icon"><Icon size={30} strokeWidth={1.35}/></div><span className="service-orbit orbit-one" /><span className="service-orbit orbit-two" /><span className="service-plus">✳</span></div>
        <div className="service-copy"><span className="small-label">{details[index]}</span><h3>{service.title}</h3><p>{service.description}</p></div>
      </motion.article>; })}
    </BentoGrid>
    <div className="page-bottom-cta"><p>Have an idea in mind? <em>Let’s build it.</em></p><Link href="/#contact" className="button button-primary">LET’S TALK <ArrowUpRight size={16}/></Link></div>
  </section>;
}
