import type { FloatingOrbConfig } from "@/types/FloatingOrbConfig";
import ReactIcon from "@/components/icons/colored/ReactIcon.astro";
import TypeScriptIcon from "@/components/icons/colored/TypeScriptIcon.astro";
import TailwindCSSIcon from "@/components/icons/colored/TailwindCSSIcon.astro";
import SupabaseIcon from "@/components/icons/colored/SupabaseIcon.astro";
import PostgreSQLIcon from "@/components/icons/colored/PostgreSQLIcon.astro";
import NodeIcon from "@/components/icons/colored/NodeIcon.astro";
import PythonIcon from "@/components/icons/colored/PythonIcon.astro";
import ViteIcon from "@/components/icons/colored/ViteIcon.astro";
import GithubIcon from "@/components/icons/GithubIcon.astro";
import Astroicon from "@/components/icons/colored/Astroicon.astro";

export const floatingOrbsData: FloatingOrbConfig[] = [
  {
    Icon: ReactIcon,
    position: "top-0 left-0 xl:left-5 2xl:left-2",
    size: "size-6 md:size-8 2xl:size-10",
    tooltip: "React 19",
    url: "https://react.dev/",
  },
  {
    Icon: TypeScriptIcon,
    position: "top-5 md:top-20 left-4 xs:left-8 md:left-12",
    size: "size-6 md:size-7 2xl:size-8",
    tooltip: "TypeScript",
    url: "https://www.typescriptlang.org/",
  },
  {
    Icon: PostgreSQLIcon,
    position: "top-15 md:top-50 left-0 xs:left-4 xl:left-5 2xl:left-2",
    size: "size-4 md:size-5 2xl:size-6",
    tooltip: "PostgreSQL",
    url: "https://www.postgresql.org/",
  },
  {
    Icon: SupabaseIcon,
    position: "bottom-20 left-0 xs:left-4 xl:left-5 2xl:left-2",
    size: "size-6 md:size-7 2xl:size-8",
    tooltip: "Supabase",
    url: "https://supabase.com/",
  },
  {
    Icon: TailwindCSSIcon,
    position: "bottom-0 left-0 xl:left-5 2xl:left-2",
    size: "size-4 md:size-5 2xl:size-6",
    tooltip: "Tailwind CSS",
    url: "https://tailwindcss.com/",
  },
  {
    Icon: NodeIcon,
    position: "top-0 right-3 sm:right-0",
    size: "size-5 md:size-7 2xl:size-8",
    tooltip: "Node.js",
    url: "https://nodejs.org/",
  },
  {
    Icon: PythonIcon,
    position: "top-0 xs:top-8 md:top-15 right-4 xs:right-8 md:right-12",
    size: "size-6 md:size-7 2xl:size-8",
    tooltip: "Python",
    url: "https://www.python.org/",
  },
  {
    Icon: ViteIcon,
    position: "top-60 xs:top-50 right-0 xs:right-0 sm:right-0 md:right-0 xl:right-3 2xl:right-0",
    size: "size-5 md:size-6 2xl:size-7",
    tooltip: "Vite",
    url: "https://vitejs.dev/",
  },
  {
    Icon: GithubIcon,
    position: "bottom-10 md:bottom-20 right-3 xs:right-8 sm:right-15 md:right-8",
    size: "size-4 xs:size-6 md:size-7 2xl:size-8",
    tooltip: "GitHub",
    url: "https://github.com/JeremySanchezDev",
  },
  {
    Icon: Astroicon,
    position: "bottom-0 right-3 sm:right-0",
    size: "size-4 md:size-5 2xl:size-6",
    tooltip: "Astro",
    url: "https://astro.build/",
  },
];
