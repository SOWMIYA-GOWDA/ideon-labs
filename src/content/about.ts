export const aboutContent = {
  metadata: {
    index: "02 / ABOUT IDEON LABS",
    purpose: "IDEON LABS — OUR PURPOSE",
    eyebrow: "MORE THAN PROJECT DEVELOPMENT",
  },
  headline: {
    creamLines: ["Behind every", "project is"] as const,
    goldLine: "a purpose.",
  },
  description: {
    before:
      "We help students turn academic ideas into real digital solutions through technology, creativity and ",
    highlight: "practical learning",
    after: ".",
  },
  mission: {
    label: "01 / OUR MISSION",
    heading: "Empower through technology.",
    description: "Transform student ideas into meaningful digital solutions.",
  },
  vision: {
    label: "02 / OUR VISION",
    heading: "Inspire student innovation.",
    description:
      "Build a culture of creativity, technology and practical learning.",
  },
  signature: {
    tagline: "FROM IDEAS TO IMPLEMENTATION.",
    philosophy: "THINK. BUILD. LEARN.",
  },
  strands: [
    { id: "ideas", index: "01", label: "Ideas", tone: "gold" },
    { id: "technology", index: "02", label: "Technology", tone: "terracotta" },
    { id: "knowledge", index: "03", label: "Knowledge", tone: "cream" },
  ] as const,
} as const;
