import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "../components/ui/Button";
import { ServiceArchitecture } from "../components/ui/ServiceArchitecture";
import { services, type ServiceId } from "../content/services";
import "../styles/services.css";

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<ServiceId>("guidance");
  const [preview, setPreview] = useState<ServiceId | null>(null);
  const active = preview ?? selected;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      section.toggleAttribute(
        "data-visible",
        entry.isIntersecting && entry.intersectionRect.height > 0
      );
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleSelect = (id: ServiceId) => {
    setSelected(id);
    setPreview(null);
  };

  return (
    <section ref={sectionRef} id="services" aria-labelledby="services-heading">
      <div className="services-meta">
        <span>03 / OUR SERVICES</span>
        <span>IDEON LABS — OUR EXPERTISE</span>
      </div>

      <div className="services-body">
        <div className="services-copy">
          <p className="services-label">YOUR VISION. OUR EXPERTISE.</p>
          <h2 id="services-heading">Every idea deserves<br />a <em>way forward.</em></h2>
          <p className="services-intro">
            From choosing the right idea to presenting your final project,{" "}
            <strong className="services-intro-emphasis">
              we&apos;re with you at every step
            </strong>
            .
          </p>
        </div>
        <div
          className="service-index"
          role="group"
          aria-label="Our services"
          onPointerLeave={() => {
            if (!sectionRef.current?.hasAttribute("data-exhibiting")) setPreview(null);
          }}
          onBlur={(event) => {
            if (!sectionRef.current?.hasAttribute("data-exhibiting") && !event.currentTarget.contains(event.relatedTarget)) setPreview(null);
          }}
        >
          {services.map(({ id, number, title }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === selected}
              aria-controls="service-detail"
              data-active={id === active}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setPreview(id);
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setPreview(id);
              }}
              onClick={() => {
                setSelected(id);
                setPreview(null);
              }}
            >
              <span>{number}</span>{title}
              <ArrowRight aria-hidden="true" size={20} />
            </button>
          ))}
        </div>

        {/* Sharing a grid cell reserves space for the tallest description at any text size. */}
        <div id="service-detail" aria-live="polite" aria-atomic="true">
          {services.map(({ id, category, description }) => (
            <div key={id} aria-hidden={id !== active}>
              <h3 className="services-label">{category}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <ServiceArchitecture
          active={active}
          isPreview={preview !== null}
          onPreview={setPreview}
          onSelect={handleSelect}
        />
      </div>

      <div className="services-signature">
        <Button disabled className="services-cta" rightIcon={<ArrowUpRight size={16} aria-hidden="true" />}>
          Start Your Project
        </Button>
        <span>FROM IDEAS TO IMPLEMENTATION.</span>
        <span>06 SERVICES / 01 COMMITMENT</span>
      </div>
    </section>
  );
}
