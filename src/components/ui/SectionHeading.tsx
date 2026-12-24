export type SectionHeadingAlign = "left" | "center";
export type SectionHeadingTone = "light" | "dark";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: SectionHeadingAlign;
  as?: "h1" | "h2" | "h3";
  tone?: SectionHeadingTone;
  className?: string;
}

/**
 * Modular section heading with optional eyebrow, title, description, and alignment controls.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: HeadingTag = "h2",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const alignmentClasses =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  const titleColor = tone === "dark" ? "text-light" : "text-text";
  const descriptionColor = tone === "dark" ? "text-secondary" : "text-text/75";
  const eyebrowColor = tone === "dark" ? "text-accent" : "text-primary";

  return (
    <div
      className={`flex max-w-2xl flex-col gap-3 ${alignmentClasses} ${className}`.trim()}
    >
      {eyebrow && <span className={`caption ${eyebrowColor}`}>{eyebrow}</span>}
      <HeadingTag className={`heading-lg ${titleColor}`}>{title}</HeadingTag>
      {description && (
        <p className={`body-lg ${descriptionColor}`}>{description}</p>
      )}
    </div>
  );
}
