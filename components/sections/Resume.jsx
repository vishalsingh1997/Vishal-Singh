"use client";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaHtml5, FaCss3, FaReact, FaJs, FaNodeJs, FaBootstrap, FaWordpress, FaGithub, FaShopify, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiExpress, SiTypescript, SiMongodb, SiMui, SiRedux, SiPostgresql, SiAntdesign, SiSupabase, SiSqlite, SiExpo, SiVercel, SiFramer, SiRadixui, SiGithubactions } from "react-icons/si";
import * as Tabs from "@radix-ui/react-tabs";
import PageIntro from "@/components/PageIntro";
import { Download, ArrowUpRight, Boxes, Braces, KeyRound, Workflow } from "lucide-react";

// about data

const about = {
  title: "About Me",
  description:
    "I’m a web developer working in web development since 2022, skilled in multiple technologies, always exploring new tools and enhancing my skills every day.",
  info: [
    { fieldName: "Name", fieldValue: "Vishal Singh" },
    {
      fieldName: "Phone",
      fieldValue: "+91-6395458500",
      path: "tel:+916395458500",
    },
    { fieldName: "Nationality", fieldValue: "Indian" },
    {
      fieldName: "Email",
      fieldValue: "vishal1997official@gmail.com",
      path: "mailto:vishal1997official@gmail.com",
    },
    { fieldName: "Experience", fieldValue: "Since 2022" },
    {
      fieldName: "LinkedIN",
      fieldValue: "vishal-singh-56a9051b5",
      path: "https://www.linkedin.com/in/vishal-singh-56a9051b5/",
    },
    { fieldName: "Language", fieldValue: "English, Hindi" },
    { fieldName: "Freelance", fieldValue: "Available" },
  ],
};

//  experience data
const experience = {
  title: "My Experience",
  description:
    "Since starting my development career in 2022, I’ve worked on various technologies, delivering innovative solutions and enhancing user experiences.",
  items: [
    {
      company: "Climbax Entertainment Pvt Ltd.",
      position: "Full Stack Web Developer",
      duration: "Dec 2024 - Present",
    },
    {
      company: "GlobEdwise Pvt Ltd.",
      position: "Front End Developer",
      duration: "Jul 2024 - Dec 2024",
    },
    {
      company: "Dotzoo Inc.",
      position: "Front End + Wp Developer",
      duration: "Oct 2022 - June 2024",
    },
    {
      company: "freelance",
      position: "WordPress Developer",
      duration: "Summer 2023",
    },
    {
      company: "Elgoss Pvt Ltd.",
      position: "Internship",
      duration: "Feb 2022 - Sep 2022",
    },
  ],
};

//  education data
const education = {
  title: "My Education",
  description:
    "Holding a Diploma and B.Tech, I launched my career as a web developer, combining education with practical skills.",
  items: [
    {
      institute: "SPMIT (AKTU) Prayagraj, UP",
      degree: "Bachelor of Technology",
      duration: "Jul 2019 - May 2022",
    },
    {
      institute: "Govt Polytechnic Rampur",
      degree: "Diploma in Electrical",
      duration: "Jul 2015 - May 2018",
    },
    {
      institute: "CBSE",
      degree: "Senior Secondary 12th",
      duration: "2015",
    },
    {
      institute: "CBSE",
      degree: "High School 10th",
      duration: "2013",
    },
  ],
};

// Skills are grouped by how they are used across projects.
const skills = {
  title: "My Skills",
  description: "The tools and technologies I use to build web applications, mobile experiences, and business products.",
  groups: [
    { id: "frontend", title: "Frontend & Languages", items: [
      { icon: <FaHtml5 />, name: "HTML 5" }, { icon: <FaCss3 />, name: "CSS 3" },
      { icon: <FaJs />, name: "JavaScript" }, { icon: <SiTypescript />, name: "TypeScript" },
      { icon: <FaReact />, name: "React JS" }, { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <SiRedux />, name: "Redux Toolkit" }, { icon: <Boxes />, name: "Zustand" },
    ] },
    { id: "ui", title: "UI & Styling", items: [
      { icon: <SiTailwindcss />, name: "Tailwind CSS" }, { icon: <FaBootstrap />, name: "Bootstrap" },
      { icon: <SiMui />, name: "Material UI" }, { icon: <SiAntdesign />, name: "Ant Design" },
      { icon: <SiFramer />, name: "Framer Motion" }, { icon: <SiRadixui />, name: "Radix UI" },
    ] },
    { id: "backend", title: "Backend & APIs", items: [
      { icon: <FaNodeJs />, name: "Node.js" }, { icon: <SiExpress />, name: "Express.js" },
      { icon: <Braces />, name: "REST APIs" }, { icon: <KeyRound />, name: "JWT & Access Control" },
    ] },
    { id: "data", title: "Databases & Platforms", items: [
      { icon: <SiMongodb />, name: "MongoDB" }, { icon: <SiPostgresql />, name: "PostgreSQL" },
      { icon: <SiSupabase />, name: "Supabase" }, { icon: <SiSqlite />, name: "SQLite" },
    ] },
    { id: "mobile", title: "Mobile Development", items: [
      { icon: <FaReact />, name: "React Native" }, { icon: <SiExpo />, name: "Expo" },
      { icon: <SiExpo />, name: "Expo Router" },
    ] },
    { id: "tools", title: "Tools & Deployment", items: [
      { icon: <FaGitAlt />, name: "Git" }, { icon: <FaGithub />, name: "GitHub" },
      { icon: <SiVercel />, name: "Vercel" }, { icon: <Workflow />, name: "CI/CD" },
      { icon: <SiGithubactions />, name: "GitHub Actions" },
    ] },
    { id: "commerce", title: "CMS & Commerce", items: [
      { icon: <FaWordpress />, name: "WordPress" }, { icon: <FaShopify />, name: "Shopify" },
    ] },
  ],
};

function SkillExplorer() {
  const reduceMotion = useReducedMotion();
  return (
    <Tabs.Root defaultValue="frontend" className="skills-explorer">
      <p className="skills-explorer-label">SELECT A CATEGORY <span>✳</span></p>
      <Tabs.List className="skills-picker" aria-label="Skill categories">
        {skills.groups.map((group) => (
          <Tabs.Trigger key={group.id} value={group.id} className="skill-filter">
            {group.title}<span aria-hidden="true">{String(group.items.length).padStart(2, "0")}</span>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {skills.groups.map((group) => (
        <Tabs.Content key={group.id} value={group.id} className="skill-tabpanel">
          <div className="skill-group-heading"><h3>{group.title}</h3><span>{String(group.items.length).padStart(2, "0")} SKILLS</span></div>
          <motion.div className="skills-grid" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.28 }}>
            {group.items.map((skill) => <div key={skill.name} className="skill-card"><span aria-hidden="true">{skill.icon}</span><strong>{skill.name}</strong></div>)}
          </motion.div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}

const sections = ["experience", "skills", "education", "about"];
const labels = { experience: "Experience", skills: "Skills", education: "Education", about: "About me" };
export default function Resume() {
  const [active, setActive] = useState("experience");
  return <section id="resume" className="wrap page-space portfolio-section"><PageIntro index="03" label="A LITTLE ABOUT ME" title="The story so" accent="far" description="A closer look at the experience, skills and ideas behind the work." action={{href:"/assets/cv/vishal-singh-resume-01-12-2026.pdf",label:"DOWNLOAD CV"}} />
    <Tabs.Root value={active} onValueChange={setActive} className="resume-layout">
      <div className="resume-sidebar"><p className="small-label">EXPLORE MY BACKGROUND</p><Tabs.List className="resume-tabs" aria-label="Resume sections">{sections.map((section,index) => <Tabs.Trigger key={section} value={section} className="resume-tab"><span><small>0{index + 1}</small>{labels[section]}</span><ArrowUpRight size={17}/></Tabs.Trigger>)}</Tabs.List><a className="resume-download" href="/assets/cv/vishal-singh-resume-01-12-2026.pdf" target="_blank" rel="noreferrer">DOWNLOAD RESUME <Download size={16}/></a></div>
      <div className="resume-content"><AnimatePresence mode="wait"><motion.div key={active} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:0.2}}>
        <Tabs.Content value="experience" forceMount={active === "experience" ? true : undefined} className="resume-panel"><div className="resume-panel-heading"><span className="small-label">01 / CAREER</span><h2>{experience.title}</h2><p>{experience.description}</p></div><div className="timeline">{experience.items.map((item) => <article className="timeline-item" key={item.company}><span className="timeline-dot"/><div><span className="timeline-date">{item.duration}</span><h3>{item.position}</h3><p>{item.company}</p></div></article>)}</div></Tabs.Content>
        <Tabs.Content value="skills" forceMount={active === "skills" ? true : undefined} className="resume-panel"><div className="resume-panel-heading"><span className="small-label">02 / TOOLKIT</span><h2>{skills.title}</h2><p>{skills.description}</p></div><SkillExplorer /></Tabs.Content>
        <Tabs.Content value="education" forceMount={active === "education" ? true : undefined} className="resume-panel"><div className="resume-panel-heading"><span className="small-label">03 / LEARNING</span><h2>{education.title}</h2><p>{education.description}</p></div><div className="timeline">{education.items.map((item) => <article className="timeline-item" key={item.institute + item.degree}><span className="timeline-dot"/><div><span className="timeline-date">{item.duration}</span><h3>{item.degree}</h3><p>{item.institute}</p></div></article>)}</div></Tabs.Content>
        <Tabs.Content value="about" forceMount={active === "about" ? true : undefined} className="resume-panel"><div className="resume-panel-heading"><span className="small-label">04 / THE PERSON</span><h2>{about.title}</h2><p>{about.description}</p></div><dl className="about-grid">{about.info.map((item) => <div key={item.fieldName}><dt>{item.fieldName}</dt><dd>{item.path ? <a href={item.path}>{item.fieldValue}</a> : item.fieldValue}</dd></div>)}</dl></Tabs.Content>
      </motion.div></AnimatePresence></div>
    </Tabs.Root>
  </section>;
}
