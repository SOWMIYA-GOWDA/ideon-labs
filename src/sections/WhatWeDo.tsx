import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent } from "react";
import { InnovationEcosystem } from "../components/ui/InnovationEcosystem";
import { technologyDomains, type DomainId } from "../content/technologyDomains";
import "../styles/what-we-do.css";

export function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedDomain, setSelectedDomain] = useState<DomainId>("ai");
  const [previewDomain, setPreviewDomain] = useState<DomainId | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Single source of truth synchronizing nav state, left explanation, and showcase visual.
  const activeDomain: DomainId = previewDomain ?? selectedDomain;
  const activeIndex = technologyDomains.findIndex((d) => d.id === activeDomain);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const header = document.querySelector("header");
    if (!section || !header) return;

    const measure = () =>
      section.style.setProperty("--capabilities-header", `${header.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header, { box: "border-box" });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && entry.intersectionRect.height > 0;
      section.toggleAttribute("data-visible", visible);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleNavBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setPreviewDomain(null);
    }
  };

  return (
    <section
      id="what-we-do"
      ref={sectionRef}
      className="blank-destination what-we-do"
      aria-labelledby="what-we-do-heading"
    >
      {/* Top Section Index */}
      <div className="capabilities-index">
        <span>01 / WHAT WE DO</span>
        <span>IDEON LABS — CAPABILITIES</span>
      </div>

      {/* Main Editorial + Showcase Region */}
      <div className="capabilities-main">
        <div className="capabilities-copy">
          <h2 id="what-we-do-heading">
            Where <em className="editorial-accent">ideas</em>{" "}
            <span className="headline-line">
              become <em className="editorial-accent">reality.</em>
            </span>
          </h2>
          <p className="capabilities-intro">
            We transform ambitious ideas into{" "}
            <strong className="editorial-accent-inline">
              meaningful digital experiences
            </strong>{" "}
            through technology, creativity and technical expertise.
          </p>
          <p className="capabilities-statement">
            <strong className="statement-lead">Six domains.</strong>{" "}
            <span className="editorial-accent">One purpose.</span>
          </p>

          {/* Stable Dynamic Domain Explanation (responds immediately to hover, focus, or click) */}
          <div
            className="capabilities-detail"
            id="capabilities-detail"
            aria-live="polite"
            aria-atomic="true"
          >
            {technologyDomains.map((domain, index) => {
              const isActive = activeDomain === domain.id;
              const { before, highlight, after } = domain.descriptionSegments;
              return (
                <div
                  key={domain.id}
                  className="capabilities-detail-layer"
                  data-active={isActive}
                  aria-hidden={!isActive}
                >
                  <div className="detail-meta">
                    <span className="detail-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="detail-category">{domain.category}</span>
                  </div>
                  <h3>{domain.name}</h3>
                  <p>
                    {before}
                    <strong className="editorial-accent-inline">
                      {highlight}
                    </strong>
                    {after}
                  </p>
                  <div className="detail-expertise-block">
                    <span className="detail-expertise-label">Core Expertise</span>
                    <ul className="detail-expertise" aria-label="Core capabilities">
                      {domain.expertise.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dedicated Six-Domain Navigation (reordered between intro and showcase on mobile) */}
        <div
          className="capabilities-nav"
          style={{ "--nav-active-index": activeIndex } as React.CSSProperties}
          role="group"
          aria-label="Select or preview a technology domain"
          onPointerLeave={() => setPreviewDomain(null)}
          onBlur={handleNavBlur}
        >
          <span className="capabilities-nav-glide" aria-hidden="true" />
          {technologyDomains.map((domain, index) => {
            const isActive = activeDomain === domain.id;
            const isSelected = selectedDomain === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                className="domain-nav-item"
                data-active={isActive}
                data-selected={isSelected}
                aria-pressed={isSelected}
                aria-controls="capabilities-detail capabilities-showcase"
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    setPreviewDomain(domain.id);
                  }
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) {
                    setPreviewDomain(domain.id);
                  }
                }}
                onClick={() => {
                  setSelectedDomain(domain.id);
                  setPreviewDomain(null);
                }}
              >
                <span className="domain-nav-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="domain-nav-name">{domain.name}</span>
                <span className="domain-nav-pip" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Large Active-Domain Visualization */}
        <div
          className="capabilities-stage"
          id="capabilities-showcase"
          data-interacted={hasInteracted ? "true" : "false"}
          onPointerDown={() => {
            if (!hasInteracted) setHasInteracted(true);
          }}
        >
          <div className="stage-exhibition-meta" aria-hidden="true">
            <span className="stage-exhibit-tag">
              EXHIBIT // {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="stage-exhibit-count">
              {String(activeIndex + 1).padStart(2, "0")} / 06
            </span>
          </div>
          <InnovationEcosystem activeDomain={activeDomain} />
          <div className="stage-interact-hint" aria-hidden="true">
            <span className="stage-hint-dot" />
            <span>Drag to explore</span>
          </div>
        </div>
      </div>

      {/* Bottom Brand Signature */}
      <div className="capabilities-footer">
        <span className="capabilities-footer-tagline">
          From Ideas to{" "}
          <span className="editorial-accent">Implementation.</span>
        </span>
        <span aria-hidden="true">06 DOMAINS / 01 CORE</span>
      </div>
    </section>
  );
}
