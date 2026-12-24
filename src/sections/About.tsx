import { useEffect, useRef } from "react";
import { InnovationDNA } from "../components/ui/InnovationDNA";
import { aboutContent } from "../content/about";
import "../styles/about.css";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const reveals = Array.from(section.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 },
    );

    for (const el of reveals) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section"
      aria-labelledby="about-heading"
    >
      {/* Top Section Metadata */}
      <div className="about-topbar">
        <span>{aboutContent.metadata.index}</span>
        <span>{aboutContent.metadata.purpose}</span>
      </div>

      {/* Main Asymmetric Editorial & Sculptural Composition */}
      <div className="about-main">
        <div className="about-editorial">
          <span className="about-eyebrow" data-reveal="eyebrow">
            {aboutContent.metadata.eyebrow}
          </span>

          <h2 id="about-heading" className="about-headline" data-reveal="headline">
            {aboutContent.headline.creamLines.map((line) => (
              <span key={line} className="about-line">
                {line}
              </span>
            ))}
            <span className="about-line about-line-gold">
              {aboutContent.headline.goldLine}
            </span>
          </h2>

          <p className="about-description" data-reveal="description">
            {aboutContent.description.before}
            <strong className="about-gold-inline">
              {aboutContent.description.highlight}
            </strong>
            {aboutContent.description.after}
          </p>
        </div>

        <div className="about-sculpture-col" data-reveal="sculpture">
          <InnovationDNA />
          <ul className="dna-legend" aria-label="Innovation DNA sculpture strands">
            {aboutContent.strands.map((strand) => (
              <li key={strand.id} className={`dna-legend-item tone-${strand.tone}`}>
                <span className="dna-swatch" aria-hidden="true" />
                <span className="dna-strand-index" aria-hidden="true">
                  {strand.index}
                </span>
                <span>{strand.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Integrated Mission & Vision Band */}
      <div className="about-mv-grid" data-reveal="mv">
        <article className="about-mv-block">
          <span className="about-mv-label">{aboutContent.mission.label}</span>
          <h3>{aboutContent.mission.heading}</h3>
          <p>{aboutContent.mission.description}</p>
        </article>

        <div className="about-mv-divider" aria-hidden="true" />

        <article className="about-mv-block">
          <span className="about-mv-label">{aboutContent.vision.label}</span>
          <h3>{aboutContent.vision.heading}</h3>
          <p>{aboutContent.vision.description}</p>
        </article>
      </div>

      {/* Compact Philosophy & Brand Signature */}
      <footer className="about-signature">
        <span>{aboutContent.signature.tagline}</span>
        <span className="about-signature-pillars">{aboutContent.signature.philosophy}</span>
      </footer>
    </section>
  );
}
