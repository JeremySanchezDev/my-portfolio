import novaSmartImage from "@/assets/projects/nova_smart.webp";
import sentinelImage from "@/assets/projects/sentinel_detector.webp";
import TailwindCSSIcon from "@/components/icons/colored/TailwindCSSIcon.astro";
import TypeScriptIcon from "@/components/icons/colored/TypeScriptIcon.astro";
import VercelIcon from "@/components/icons/colored/VercelIcon.astro";
import ReactIcon from "@/components/icons/colored/ReactIcon.astro";
import ViteIcon from "@/components/icons/colored/ViteIcon.astro";
import SupabaseIcon from "@/components/icons/colored/SupabaseIcon.astro";
import type { Project } from "@/types/Project";
import NodeIcon from "@/components/icons/colored/NodeIcon.astro";
import CodeIcon from "@/components/icons/CodeIcon.astro";
import PythonIcon from "@/components/icons/colored/PythonIcon.astro";
import BashIcon from "@/components/icons/colored/BashIcon.astro";

export const projectsData: Project[] = [
  {
    title: "projects.nova_smart.title",
    description: "projects.nova_smart.description",
    image: novaSmartImage,
    demoUrl: "https://nova-smart-intranet.vercel.app/",
    demoLabel: "projects.button.visit",
    stack: [
      { title: "React 19", Icon: ReactIcon },
      { title: "TypeScript 6", Icon: TypeScriptIcon },
      { title: "Vite 8", Icon: ViteIcon },
      { title: "Tailwind CSS 3.4", Icon: TailwindCSSIcon },
      { title: "Supabase (PostgreSQL & RLS)", Icon: SupabaseIcon },
      { title: "Vercel", Icon: VercelIcon },
    ],
  },
  {
    title: "projects.sentinel.title",
    description: "projects.sentinel.description",
    image: sentinelImage,
    demoUrl: "https://www.npmjs.com/package/@jeremysanchezdev/sentinel-detector",
    codeUrl: "https://github.com/JeremySanchezDev/detectar_lacra",
    demoLabel: "projects.button.npm",
    stack: [
      { title: "Python", Icon: PythonIcon },
      { title: "Node.js", Icon: NodeIcon },
      { title: "CLI / Terminal", Icon: BashIcon },
      { title: "OpenRouter (AI)", Icon: CodeIcon },
    ],
  },
];

