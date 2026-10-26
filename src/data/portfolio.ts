import projectNova from "../assets/bazer-dor.png";
import projectPulse from "../assets/bangla-news-24.png";
import projectLedgerly from "../assets/fit-log.png";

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
  // Add the public URL of the deployed project ("" hides the Live button).
  liveUrl: string;
  // Add the GitHub repository URL ("" hides the GitHub button).
  githubUrl: string;
};

export const projects: Project[] = [
  {
    title: "Bazar Dor",
    blurb:
      "A real-time market price tracking platform built with Next.js to help users explore daily",
    stack: "Next.js",
    image: projectNova,
    liveUrl: "https://bazar-dor-two-jet.vercel.app/",
    githubUrl: "https://github.com/jenodinerifat59/Bazar-Dor",
  },
  {
    title: "Bangla News 24",
    blurb: "A modern Bangla news platform delivering category-based news with a responsive user interface.",
    stack: "Next.js",
    image: projectPulse,
    liveUrl: "https://bangla-news-24-kx5r.vercel.app/",
    githubUrl: "https://github.com/jenodinerifat59/bangla-news-24",
  },
  {
    title: "Fit-Log",
    blurb:
      "A fitness tracking application that helps users explore workouts and manage their personalized workout plans",
    stack: "React.js",
    image: projectLedgerly,
    liveUrl: "https://fit-log-2nxu.vercel.app/",
    githubUrl: "https://github.com/jenodinerifat59/Fit-Log",
  },
];

// Edit shared profile details here. Add a public CV URL when your file is ready.
export const profile = {
  name: "Md. Jenodine Islam Rifat",
  firstLine: "Md. Jenodine",
  secondLine: "Islam Rifat",
  navigationName: "Jenodine Rifat",
  initials: "JR",
  introduction: "I build fast, expressive interfaces with modern web tech — turning ideas into polished, accessible products people enjoy using.",
  // Add your WhatsApp number in international format, e.g. "8801XXXXXXXXX" ("" hides it).
  whatsapp: "",
  email: "mdjenodineislamrifat@gmail.com",
  cvUrl: "https://drive.google.com/file/d/1ysP169x3ubXKIsYSqX-88oYOp1Zlnae-/view",
  about: "I'm a frontend developer based in Dhaka, Bangladesh, focused on turning design and product ideas into accessible, performant interfaces. I work most comfortably in React and Tailwind, and I care about the details that make a UI feel considered — layout, motion, and the small interactions in between.",
  location: "Dhaka, BD",
  role: "Frontend Developer",
  status: "Open to work",
  focus: "Aspiring Full-Stack Developer",
  availability: "Available for freelance and full-time frontend roles.",
  githubUrl: "https://github.com/jenodinerifat59",
  linkedinUrl: "https://www.linkedin.com/in/jenodinerifat",
};
