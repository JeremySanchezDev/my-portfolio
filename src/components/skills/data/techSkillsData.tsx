import { type TechGridItem } from "@/components/skills/components/TechGrid";
import {
  DotNetIcon,
  ExpressIcon,
  NodeIcon,
} from "@/components/skills/icons/server-side";
import {
  AndroidIcon,
  AstroIcon,
  BootstrapIcon,
  NextIcon,
  ReactIcon,
  TailwindIcon,
  ViteIcon,
} from "@/components/skills/icons/client-side";
import {
  CSharpIcon,
  CssIcon,
  HtmlIcon,
  JavaIcon,
  JavaScriptIcon,
  KotlinIcon,
  PythonIcon,
  SQLLanguageIcon,
  TypeScriptIcon,
} from "@/components/skills/icons/languages";
import {
  MongoIcon,
  PostgreSQLIcon,
  SqlServerIcon,
  SQLiteIcon,
} from "@/components/skills/icons/databases";
import {
  AwsIcon,
  DockerIcon,
  FirebaseIcon,
  SupabaseIcon,
  VercelIcon,
} from "@/components/skills/icons/cloud-devops";
import {
  AndroidStudioIcon,
  AntigravityIcon,
  GitHubIcon,
  GitIcon,
  PostmanIcon,
  PowerBIIcon,
  TerminalIcon,
  VisualStudioIcon,
} from "@/components/skills/icons/tools-ides";

import type { TranslationKey } from "@/i18n/types";

export const techSkillsData: Partial<Record<TranslationKey, TechGridItem[]>> = {
  "skills.categories.server": [
    { Icon: NodeIcon, name: "Node.js", tooltip: { color: "#339933" } },
    { Icon: ExpressIcon, name: "Express", tooltip: { color: "#000000" } },
    { Icon: DotNetIcon, name: ".NET", tooltip: { color: "#512BD4" } },
  ],

  "skills.categories.client": [
    { Icon: AstroIcon, name: "Astro", tooltip: { color: "#ff5d01" } },
    { Icon: ReactIcon, name: "React", tooltip: { color: "#61DAFB" } },
    { Icon: NextIcon, name: "Next.js", tooltip: { color: "#000000" } },
    { Icon: ViteIcon, name: "Vite", tooltip: { color: "#646CFF" } },
    { Icon: TailwindIcon, name: "Tailwind CSS", tooltip: { color: "#06B6D4" } },
    { Icon: BootstrapIcon, name: "Bootstrap", tooltip: { color: "#563D7C" } },
    { Icon: AndroidIcon, name: "Android", tooltip: { color: "#a4c639" } },
  ],

  "skills.categories.languages": [
    { Icon: TypeScriptIcon, name: "TypeScript", tooltip: { color: "#3178C6" } },
    { Icon: JavaScriptIcon, name: "JavaScript", tooltip: { color: "#f7df1e" } },
    { Icon: PythonIcon, name: "Python", tooltip: { color: "#3776AB" } },
    { Icon: JavaIcon, name: "Java", tooltip: { color: "#007396" } },
    { Icon: KotlinIcon, name: "Kotlin", tooltip: { color: "#7F52FF" } },
    { Icon: CSharpIcon, name: "C#", tooltip: { color: "#68217A" } },
    { Icon: SQLLanguageIcon, name: "SQL", tooltip: { color: "#00bcf2" } },
  ],

  "skills.categories.databases": [
    { Icon: PostgreSQLIcon, name: "PostgreSQL (PL/SQL)", tooltip: { color: "#336791" } },
    { Icon: MongoIcon, name: "MongoDB", tooltip: { color: "#499D4A" } },
    { Icon: SqlServerIcon, name: "SQL Server", tooltip: { color: "#000000" } },
    { Icon: SQLiteIcon, name: "SQLite", tooltip: { color: "#0f7fcc" } },
  ],

  "skills.categories.cloud": [
    { Icon: SupabaseIcon, name: "Supabase", tooltip: { color: "#3ECF8E" } },
    { Icon: AwsIcon, name: "AWS", tooltip: { color: "#FF9900" } },
    { Icon: FirebaseIcon, name: "Firebase", tooltip: { color: "#ffc24a" } },
    { Icon: VercelIcon, name: "Vercel", tooltip: { color: "#000000" } },
    { Icon: DockerIcon, name: "Docker", tooltip: { color: "#2496ED" } },
  ],

  "skills.categories.tools": [
    { Icon: PowerBIIcon, name: "Power BI (ETL)", tooltip: { color: "#F2C811" } },
    { Icon: AntigravityIcon, name: "Antigravity IDE", tooltip: { color: "#6366F1" } },
    { Icon: GitIcon, name: "Git", tooltip: { color: "#F05032" } },
    { Icon: GitHubIcon, name: "GitHub", tooltip: { color: "#181717" } },
    { Icon: TerminalIcon, name: "Terminal / CLI", tooltip: { color: "#323232" } },
    { Icon: VisualStudioIcon, name: "VS Code", tooltip: { color: "#007ACC" } },
    { Icon: AndroidStudioIcon, name: "Android Studio", tooltip: { color: "#3DDC84" } },
  ],
};