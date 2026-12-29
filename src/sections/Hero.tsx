import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { HeroJourney } from "../components/hero/HeroJourney";

/**
 * Fullscreen scroll-driven cinematic storytelling Hero section:
 * rocky canyon environment, 5-stage Evolution of an Idea centerpiece,
 * Bodoni Moda & Space Grotesk editorial titles, and seamless What We Do transition.
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-section hero-canyon relative"
    >
      <div className="hero-layout">
        <div className="hero-grid">
          {/* Scene 01 (0–20%) — Left Editorial Framing */}
          <div className="hero-copy story-scene story-scene-1" data-scene="1">
            <span className="story-eyebrow">
              IDEON LABS / FROM CONCEPT TO CREATION
            </span>

            <h1 id="hero-heading" className="story-headline">
              <span className="story-line-mask">
                <span className="story-line" style={{ "--line": 0 } as CSSProperties}>
                  Great ideas.
                </span>
              </span>
              <span className="story-line-mask">
                <span className="story-line" style={{ "--line": 1 } as CSSProperties}>
                  <em className="story-italic">Greater possibilities.</em>
                </span>
              </span>
            </h1>

            <p className="story-support">
              Turning your vision into real-world innovation.
            </p>

            <div className="story-actions">
              <a href="#contact" className="story-cta">
                <span>Start Your Project</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Fullscreen WebGL Canyon & Sequential Storytelling Scenes 02–05 */}
          <div className="hero-visual-anchor">
            <div className="hero-visual-transform">
              <HeroJourney />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
