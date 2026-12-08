import { FaAws, FaCheckDouble, FaCss3Alt, FaHtml5, FaPlug, FaUsers, FaVial } from "react-icons/fa6";
import {
  SiAndroid, SiApple, SiDocker, SiExpress, SiFastapi, SiGit, SiJavascript, SiMongodb, SiMysql,
  SiNodedotjs, SiPython, SiReact, SiTypescript, SiVuedotjs,
} from "react-icons/si";

const icons = {
  TypeScript: [SiTypescript, "#3178c6"],
  JavaScript: [SiJavascript, "#e5c100"],
  Python: [SiPython, "#4b8bbe"],
  HTML: [FaHtml5, "#e34f26"],
  CSS: [FaCss3Alt, "#2965f1"],
  "Node.js": [SiNodedotjs, "#5fa04e"],
  Express: [SiExpress, "currentColor"],
  FastAPI: [SiFastapi, "#009688"],
  "REST APIs": [FaPlug, "#f59e0b"],
  MySQL: [SiMysql, "#4479a1"],
  MongoDB: [SiMongodb, "#47a248"],
  React: [SiReact, "#2ab8e0"],
  "React Native": [SiReact, "#2ab8e0"],
  "Vue.js": [SiVuedotjs, "#4fc08d"],
  iOS: [SiApple, "currentColor"],
  Android: [SiAndroid, "#3ddc84"],
  AWS: [FaAws, "#ff9900"],
  Docker: [SiDocker, "#2496ed"],
  Git: [SiGit, "#f05032"],
  "Unit testing": [FaVial, "#a78bfa"],
  "Integration testing": [FaCheckDouble, "#34d399"],
  "Agile/Scrum": [FaUsers, "#f472b6"],
} as const;

export function SkillIcon({ name }: { name: string }) {
  const entry = icons[name as keyof typeof icons];
  if (!entry) return null;
  const [Icon, color] = entry;
  return <Icon aria-hidden="true" className="size-7" style={{ color }} />;
}
