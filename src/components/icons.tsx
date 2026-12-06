import type { IconType } from "react-icons";
import {
  SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiNodedotjs, SiNestjs, SiSpringboot,
  SiPostgresql, SiHtml5, SiCss, SiRedux, SiMui, SiStyledcomponents, SiTestinglibrary, SiJest,
  SiCucumber, SiMongodb, SiGit, SiDocker, SiIntellijidea, SiGithubcopilot, SiClaude, SiCursor,
  SiModelcontextprotocol, SiLangchain, SiExpo, SiSupabase, SiSqlite, SiPython, SiFastapi,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import { TbBrandOpenai, TbBrandVscode, TbMasksTheater } from "react-icons/tb";

export const techIcons: Record<string, IconType> = {
  js: SiJavascript,
  ts: SiTypescript,
  react: SiReact,
  next: SiNextdotjs,
  node: SiNodedotjs,
  nest: SiNestjs,
  spring: SiSpringboot,
  java: FaJava,
  postgres: SiPostgresql,
  html: SiHtml5,
  css: SiCss,
  redux: SiRedux,
  mui: SiMui,
  styled: SiStyledcomponents,
  rtl: SiTestinglibrary,
  jest: SiJest,
  playwright: TbMasksTheater,
  cucumber: SiCucumber,
  mongo: SiMongodb,
  git: SiGit,
  docker: SiDocker,
  aws: FaAws,
  vscode: TbBrandVscode,
  intellij: SiIntellijidea,
  copilot: SiGithubcopilot,
  claude: SiClaude,
  cursor: SiCursor,
  mcp: SiModelcontextprotocol,
  langchain: SiLangchain,
  openai: TbBrandOpenai,
  expo: SiExpo,
  supabase: SiSupabase,
  sqlite: SiSqlite,
  python: SiPython,
  fastapi: SiFastapi,
};

export function TechIcon({ id, className, style }: { id: string; className?: string; style?: React.CSSProperties }) {
  const Icon = techIcons[id] ?? SiReact;
  return <Icon className={className} style={style} aria-hidden />;
}
