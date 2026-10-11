import projectNova from "@/assets/project-nova.jpg";
import projectPulse from "@/assets/project-pulse.jpg";
import projectLedgerly from "@/assets/project-ledgerly.jpg";

export type Skill = { name: string; level: number };

export const skills: Skill[] = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 80 },
  { name: "JavaScript", level: 70 },
  { name: "Tailwind CSS", level: 70 },
  { name: "React", level: 65 },
  { name: "Bootstrap", level: 60 },
  { name: "TypeScript", level: 50 },
  { name: "Next.js", level: 50 },
];

export type Project = {
  title: string;
  blurb: string;
  stack: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: "Nova Commerce",
    blurb:
      "A checkout-first storefront built in Next.js with an emphasis on speed.",
    stack: "Next.js",
    image: projectNova,
  },
  {
    title: "Pulse Analytics",
    blurb: "Realtime metrics dashboard with a component-driven React core.",
    stack: "React",
    image: projectPulse,
  },
  {
    title: "Ledgerly",
    blurb:
      "A personal-finance app styled with Tailwind and crafted microinteractions.",
    stack: "Tailwind",
    image: projectLedgerly,
  },
];

// Edit shared profile details here. Add a public CV URL when your file is ready.
export const profile = {
  name: "Md. Jenodine Islam Rifat",
  firstLine: "Md. Jenodine",
  secondLine: "Islam Rifat",
  navigationName: "Jenodine Islam",
  initials: "JR",
  introduction: "I build fast, expressive interfaces with modern web tech — turning ideas into polished, accessible products people enjoy using.",
  email: "hello@rifat.dev",
  cvUrl: "",
  about: "I'm a frontend developer based in Dhaka, Bangladesh, focused on turning design and product ideas into accessible, performant interfaces. I work most comfortably in React and Tailwind, and I care about the details that make a UI feel considered — layout, motion, and the small interactions in between.",
  location: "Dhaka, BD",
  role: "Frontend Developer",
  status: "Open to work",
  focus: "UI & UX",
  availability: "Available for freelance and full-time frontend roles.",
  githubUrl: "#",
  linkedinUrl: "#",
};
