// Skills are grouped by how they are used across projects.
export const skills = {
  title: "My Skills",
  description: "The tools and technologies I use to build web applications, mobile experiences, and business products.",
  groups: [
    { id: "frontend", title: "Frontend & Languages", items: [
      { icon: "FaHtml5", name: "HTML 5" }, { icon: "FaCss3", name: "CSS 3" },
      { icon: "FaJs", name: "JavaScript" }, { icon: "SiTypescript", name: "TypeScript" },
      { icon: "FaReact", name: "React JS" }, { icon: "SiNextdotjs", name: "Next.js" },
      { icon: "SiRedux", name: "Redux Toolkit" }, { icon: "Boxes", name: "Zustand" },
      { icon: "Braces", name: "Axios" }, { icon: "Workflow", name: "Core Web Vitals" },
    ] },
    { id: "genai", title: "Generative AI & LLMs", items: [
      { icon: "Boxes", name: "LangChain" }, { icon: "Braces", name: "Large Language Models" },
      { icon: "Workflow", name: "Retrieval-Augmented Generation (RAG)" }, { icon: "Braces", name: "Prompt Engineering" },
      { icon: "Boxes", name: "Conversational AI Agents" },
    ] },
    { id: "ai-tools", title: "AI Tools & Productivity", items: [
      { icon: "Braces", name: "ChatGPT" }, { icon: "Braces", name: "OpenAI Codex" },
      { icon: "Braces", name: "Cursor IDE" }, { icon: "FaGithub", name: "GitHub Copilot" },
      { icon: "Braces", name: "Claude AI" }, { icon: "Braces", name: "Gemini" },
    ] },
    { id: "ui", title: "UI & Styling", items: [
      { icon: "SiTailwindcss", name: "Tailwind CSS" }, { icon: "FaBootstrap", name: "Bootstrap" },
      { icon: "SiMui", name: "Material UI" }, { icon: "SiAntdesign", name: "Ant Design" },
      { icon: "SiFramer", name: "Framer Motion" }, { icon: "SiRadixui", name: "Radix UI" },
      { icon: "Boxes", name: "shadcn/ui" }, { icon: "FaCss3", name: "Sass" },
      { icon: "Workflow", name: "Recharts" }, { icon: "Workflow", name: "Chart.js" },
    ] },
    { id: "backend", title: "Backend & APIs", items: [
      { icon: "FaNodeJs", name: "Node.js" }, { icon: "SiExpress", name: "Express.js" },
      { icon: "Braces", name: "REST APIs" }, { icon: "KeyRound", name: "JWT & Access Control" },
    ] },
    { id: "data", title: "Databases & Platforms", items: [
      { icon: "SiMongodb", name: "MongoDB" }, { icon: "SiPostgresql", name: "PostgreSQL" },
      { icon: "SiSupabase", name: "Supabase" }, { icon: "SiSqlite", name: "SQLite" },
      { icon: "Boxes", name: "MySQL" },
    ] },
    { id: "mobile", title: "Mobile Development", items: [
      { icon: "FaReact", name: "React Native" }, { icon: "SiExpo", name: "Expo" },
      { icon: "SiExpo", name: "Expo Router" },
    ] },
    { id: "tools", title: "Tools & Deployment", items: [
      { icon: "FaGitAlt", name: "Git" }, { icon: "FaGithub", name: "GitHub" },
      { icon: "SiVercel", name: "Vercel" }, { icon: "Workflow", name: "CI/CD" },
      { icon: "SiGithubactions", name: "GitHub Actions" }, { icon: "Workflow", name: "Jira" },
    ] },
    { id: "commerce", title: "CMS & Commerce", items: [
      { icon: "FaWordpress", name: "WordPress" }, { icon: "FaShopify", name: "Shopify" },
    ] },
  ],
};


export const skillCount = new Set(
  skills.groups.flatMap((group) => group.items.map((item) => item.name.trim().toLowerCase()))
).size;
