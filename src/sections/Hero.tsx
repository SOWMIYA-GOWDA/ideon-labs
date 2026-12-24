import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../components/ui/Button";
import { HeroVisual } from "../components/ui/HeroVisual";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

/**
 * Primary editorial Hero section with split layout, sequenced motion, and abstract studio visual.
 */
export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number, yOffset = 14) =>
    shouldReduceMotion
      ? {
          initial: { opacity: 1, y: 0 },
          animate: { opacity: 1, y: 0 },
        }
      : {
          initial: { opacity: 0, y: yOffset },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE_EDITORIAL },
        };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-section relative bg-light"
    >
      <div className="hero-layout">
        <div className="hero-grid">
          {/* Left Column: Editorial Content */}
          <div className="hero-copy flex flex-col items-start">
            <motion.span
              {...fadeUp(0, 8)}
              className="caption text-primary"
            >
              IDEAS INTO REALITY
            </motion.span>

            <motion.h1
              id="hero-heading"
              {...fadeUp(0.08, 16)}
              className="heading-xl mt-4 text-text sm:mt-5"
            >
              <span className="block">Your Ideas.</span>
              <span className="block">
                Our <span className="text-primary">Innovation.</span>
              </span>
              <span className="block">Real Projects.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16, 12)}
              className="body-lg mt-6 max-w-xl text-text/80 sm:mt-7"
            >
              From choosing your project idea to building, documenting and
              presenting it — we help students turn concepts into working
              solutions.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.24, 10)}
              className="mt-8 flex w-full flex-col gap-3.5 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Button
                href="#contact"
                variant="primary"
                size="lg"
                rightIcon={<ArrowUpRight size={18} />}
                className="w-full font-heading font-semibold hover:border-accent hover:bg-accent hover:text-text sm:w-auto"
              >
                Start Your Project
              </Button>

              <Button
                href="#services"
                variant="outline"
                size="lg"
                className="w-full font-heading font-semibold sm:w-auto"
              >
                Explore Our Services
              </Button>
            </motion.div>
          </div>

          {/* Right Column: Abstract Creative Visual */}
          <div className="hero-visual-anchor w-full">
            <div className="hero-visual-transform">
              <HeroVisual />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
