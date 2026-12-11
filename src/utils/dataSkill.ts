import {
  BootstrapLogo,
  CssLogo,
  GolangLogo,
  HtmlLogo,
  JavascriptLogo,
  NodeJsLogo,
  ReactLogo,
  TypescriptLogo,
} from "../assets";
import { ISkill } from "../types/dataSkill.type";

export const dataSkills: ISkill[] = [
  {
    name: "HTML",
    level: "Advanced",
    image: HtmlLogo,
  },
  {
    name: "CSS",
    level: "Advanced",
    image: CssLogo,
  },
  {
    name: "Javascript",
    level: "Intermediate",
    image: JavascriptLogo,
  },
  {
    name: "Bootstrap",
    level: "Intermediate",
    image: BootstrapLogo,
  },
  {
    name: "ReactJS",
    level: "Intermediate",
    image: ReactLogo,
  },
  {
    name: "Typescript",
    level: "Intermediate",
    image: TypescriptLogo,
  },
  {
    name: "NextJS",
    level: "Intermediate",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Nextjs-logo.svg/1200px-Nextjs-logo.svg.png",
  },
  {
    name: "NodeJs",
    level: "Beginner",
    image: NodeJsLogo,
  },
  {
    name: "Golang",
    level: "Beginner",
    image: GolangLogo,
  },
  {
    name: "Jest",
    level: "Beginner",
    image: "https://jestjs.io/img/opengraph.png",
  },
  {
    name: "React Native",
    level: "Beginner",
    image:
      "https://www.kindpng.com/picc/m/765-7652239_react-native-svg-logo-hd-png-download.png",
  },
  {
    name: "MongoDB",
    level: "Beginner",
    image: "https://infinapps.com/wp-content/uploads/2018/10/mongodb-logo.png",
  },
  {
    name: "Express",
    level: "Beginner",
    image:
      "https://assets.website-files.com/60b9fdcaf8c317a1cfdb2bd9/60d5df5a051d8765f7027878_expressjs.png",
  },
  {
    name: "TailwindCSS",
    level: "Intermediate",
    image: "https://miro.medium.com/max/450/1*9V4r2JpA02Jzu0Tro-i6hg.png",
  },
  {
    name: "Ant Design",
    level: "Intermediate",
    image:
      "https://gw.alipayobjects.com/zos/rmsportal/rlpTLlbMzTNYuZGGCVYM.png",
  },
  {
    name: "Sass/Scss",
    level: "Intermediate",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Sass_Logo_Color.svg/1280px-Sass_Logo_Color.svg.png",
  },
];

export interface ISkillGroup {
  title: string;
  items: string[];
}

export const skillGroups: ISkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Electron",
      "React Native",
    ],
  },
  {
    title: "Styling & UI",
    items: ["TailwindCSS", "Ant Design", "Styled-Components", "Sass/Scss"],
  },
  {
    title: "State & data",
    items: [
      "Redux",
      "Zustand",
      "React Query",
      "WebSocket",
      "ECharts",
      "ApexCharts",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Golang",
      "Payment gateway integration",
      "Telegram Bot",
    ],
  },
  {
    title: "Database",
    items: ["PostgreSQL", "MongoDB", "Prisma ORM"],
  },
  {
    title: "DevOps",
    items: [
      "Docker",
      "Docker Compose",
      "GitHub Actions (CI/CD)",
      "Nginx",
      "Linux / VPS",
      "Git",
    ],
  },
  {
    title: "Testing",
    items: ["Jest", "React Testing Library"],
  },
  {
    title: "AI & Automation",
    items: [
      "AI-assisted development (Claude Code, Codex, OpenCode)",
      "AI agents & automation (Hermes Agent)",
      "LLM API integration",
      "Prompt & context engineering",
    ],
  },
];

export const skills = skillGroups.flatMap((group) => group.items);
