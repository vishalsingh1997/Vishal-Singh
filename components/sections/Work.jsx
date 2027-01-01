"use client";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import { projects } from "@/lib/work-data";

export default function Work() {
  return <section id="work" className="wrap page-space portfolio-section"><PageIntro index="02" label="SELECTED WORK" title="A selection of" accent="things I’ve built" description="A collection of interfaces, websites and applications, each made with purpose and attention to detail." action={{href:"/#contact",label:"WORK TOGETHER"}} />
    <div className="work-meta"><span>PROJECT INDEX <b> / {String(projects.length).padStart(2,"0")}</b></span><span>SELECT A PROJECT TO EXPLORE ↗</span></div>
    <section className="project-grid" aria-label="Projects">{projects.map((project, index) => <Dialog.Root key={project.num}>
      <Dialog.Trigger asChild><motion.button id={`project-${project.num}`} type="button" className="project-card" initial={{opacity:0, y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}} transition={{duration:0.4,delay:(index % 3)*0.06}}>
        <div className="project-image"><Image src={project.image} alt="" fill loading={index === 0 ? "eager" : "lazy"} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 33vw" style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined} /><span className="project-image-overlay" /><span className="project-index">{String(index + 1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</span><span className="project-open" aria-hidden="true"><ArrowUpRight size={20}/></span></div>
        <div className="project-card-copy"><div><span className="small-label">{project.category}</span><h3>{project.title}</h3></div><span className="project-view">VIEW PROJECT ↗</span></div>
      </motion.button></Dialog.Trigger>
      <Dialog.Portal><Dialog.Overlay className="dialog-overlay"/><Dialog.Content className="project-dialog"><Dialog.Close className="dialog-close" aria-label="Close project details"><X size={20}/></Dialog.Close><div className="dialog-image"><Image src={project.image} alt={project.imageAlt || `${project.title} project screenshot`} fill sizes="(max-width: 800px) 100vw, 800px" style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined} /></div><div className="dialog-body"><span className="small-label">{String(index + 1).padStart(2,"0")} / {project.category}</span><Dialog.Title className="dialog-title">{project.title}</Dialog.Title><Dialog.Description className="dialog-description">{project.description}</Dialog.Description><div className="tags">{project.stack.map((item) => <span key={item.name}>{item.name}</span>)}</div><div className="dialog-actions">{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="button button-primary">VISIT WEBSITE <ExternalLink size={16}/></a>}{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="button button-outline">VIEW CODE <Github size={16}/></a>}</div></div></Dialog.Content></Dialog.Portal>
    </Dialog.Root>)}</section>
  </section>;
}
