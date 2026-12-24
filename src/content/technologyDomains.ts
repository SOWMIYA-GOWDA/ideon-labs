export interface DomainDescriptionSegments {
  readonly before: string;
  readonly highlight: string;
  readonly after: string;
}

export const technologyDomains = [
  {
    id: "ai",
    category: "INTELLIGENT SYSTEMS",
    name: "AI & Machine Learning",
    description:
      "Building intelligent solutions that learn from data, recognize patterns and turn complex challenges into practical applications.",
    descriptionSegments: {
      before:
        "Building intelligent solutions that learn from data, recognize patterns and turn complex challenges into ",
      highlight: "practical applications",
      after: ".",
    },
  },
  {
    id: "web",
    category: "DIGITAL EXPERIENCES",
    name: "Web Development",
    description:
      "Creating responsive, intuitive and scalable web applications that combine thoughtful design with modern development technologies.",
    descriptionSegments: {
      before: "Creating ",
      highlight: "responsive, intuitive and scalable",
      after:
        " web applications that combine thoughtful design with modern development technologies.",
    },
  },
  {
    id: "mobile",
    category: "CONNECTED EXPERIENCES",
    name: "Mobile Applications",
    description:
      "Designing seamless mobile experiences that bring ideas to life through intuitive interfaces and reliable application functionality.",
    descriptionSegments: {
      before: "Designing ",
      highlight: "seamless mobile experiences",
      after:
        " that bring ideas to life through intuitive interfaces and reliable application functionality.",
    },
  },
  {
    id: "data",
    category: "DATA-DRIVEN INSIGHTS",
    name: "Data Science",
    description:
      "Transforming complex datasets into meaningful insights through analytical techniques, visualization and predictive modelling.",
    descriptionSegments: {
      before: "Transforming complex datasets into ",
      highlight: "meaningful insights",
      after:
        " through analytical techniques, visualization and predictive modelling.",
    },
  },
  {
    id: "software",
    category: "DIGITAL ENGINEERING",
    name: "Software Development",
    description:
      "Engineering reliable software solutions through structured architecture, efficient workflows and modern development practices.",
    descriptionSegments: {
      before: "Engineering ",
      highlight: "reliable software solutions",
      after:
        " through structured architecture, efficient workflows and modern development practices.",
    },
  },
  {
    id: "academic",
    category: "IDEAS TO IMPLEMENTATION",
    name: "Academic & Final-Year Projects",
    description:
      "Helping students transform academic concepts into working software projects through technical guidance, implementation, documentation and demo preparation.",
    descriptionSegments: {
      before: "Helping students transform academic concepts into ",
      highlight: "working software projects",
      after:
        " through technical guidance, implementation, documentation and demo preparation.",
    },
  },
] as const;

export type DomainId = (typeof technologyDomains)[number]["id"];
