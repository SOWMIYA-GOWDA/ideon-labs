import { useState, type RefObject } from "react";
import { Container } from "../components/ui/Container";
import { BlueprintSheet } from "../components/ui/BlueprintSheet";
import { journey } from "../content/journey";
import "../styles/journey.css";

export function HowItWorks({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const [selected, select] = useState(0);
  const phase = journey[selected];
  return (
    <section id="how-it-works" ref={sectionRef} aria-labelledby="journey-title">
      <Container>
        <p className="journey-label">The development journey</p>
        <div className="journey-intro">
          <h2 id="journey-title">From your first idea to your final demo.</h2>
          <p>A clear, collaborative development journey designed to turn your ideas into working projects you can understand, explain and confidently present.</p>
        </div>
        <div className="journey-controls" role="group" aria-label="Development phase">
          {journey.map((item, index) => <button type="button" key={item.name} aria-pressed={selected === index}
            onClick={() => select(index)}><span>0{index + 1}</span> {item.name}</button>)}
        </div>
        <div className="journey-study">
          <BlueprintSheet phase={phase} number={`0${selected + 1}`}/>
          <div className="journey-explanations">
            {journey.map((item, index) => <div key={item.name} aria-hidden={index !== selected}>
              <p className="journey-label">{item.name}</p>
              <h3>{item.heading}</h3><p>{item.description}</p>
              <blockquote>{item.example}</blockquote>
              <p><strong>Learning outcome</strong> · {item.outcome}</p>
            </div>)}
          </div>
        </div>
      </Container>
    </section>
  );
}
