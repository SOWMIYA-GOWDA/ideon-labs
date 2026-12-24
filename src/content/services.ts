export const services = [
  {
    id: "guidance",
    number: "01",
    title: "Project Selection & Guidance",
    category: "IDEATION",
    description: "Find the right project idea for your interests, skills and academic goals.",
  },
  {
    id: "development",
    number: "02",
    title: "Project Development",
    category: "DEVELOPMENT",
    description: "Build practical software solutions using suitable modern technologies.",
  },
  {
    id: "implementation",
    number: "03",
    title: "Project Implementation",
    category: "IMPLEMENTATION",
    description: "Turn your concept into a functional, testable application.",
  },
  {
    id: "explanation",
    number: "04",
    title: "Technical Explanation",
    category: "UNDERSTANDING",
    description: "Understand your project's code, architecture and technical workflow.",
  },
  {
    id: "documentation",
    number: "05",
    title: "Documentation Support",
    category: "DOCUMENTATION",
    description: "Prepare clear, structured project reports and technical documentation.",
  },
  {
    id: "demo",
    number: "06",
    title: "Demo & Viva Preparation",
    category: "PRESENTATION",
    description: "Present your project confidently with a strong technical understanding.",
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];
