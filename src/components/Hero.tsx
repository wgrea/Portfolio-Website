// src/components/Hero.tsx
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, FileText } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Hero = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const focusAreas = [
    {
      label: "Information Architecture",
      classes: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    },
    {
      label: "Design Systems",
      classes: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    },
    {
      label: "React • SvelteKit • TypeScript",
      classes: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    },
    {
      label: "Three.js & Spatial UI",
      classes: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    },
    {
      label: "Motion & Interaction Design",
      classes: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    },
    {
      label: "Systems & Product Support",
      classes: "bg-surface text-surface-foreground border-border/50",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-surface to-background overflow-hidden px-4"
    >
      {/* Content */}
      <div
        className={`relative z-10 text-center max-w-4xl w-full animate-on-scroll ${
          isVisible ? "visible" : ""
        }`}
      >
        {/* Main Heading & Subtitle */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-400 dark:from-blue-400 dark:to-teal-300 leading-tight">
            William Greaney
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-medium text-foreground/90 mb-3">
            UX Engineer &amp; Information Architect
          </p>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Computer Science graduate crafting schema-first web apps, component systems, and interactive 3D interfaces that turn complex workflows into clear decisions.
          </p>
        </div>

        {/* Status Badges */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center mb-8 sm:mb-10">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-surface/80 border border-border/50 rounded-full text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Open to UX Engineer, Product Support &amp; IT roles
          </div>
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-surface/80 border border-border/50 rounded-full text-sm">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            Remote / Hybrid (Chicagoland) • Async-first
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 mb-8 sm:mb-10">
          {/* Primary Calls to Action */}
          <Button
            asChild
            variant="hero"
            size="lg"
            className="group w-full sm:w-auto bg-gradient-to-r from-blue-500 to-teal-400 dark:from-blue-400 dark:to-teal-300 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-300"
          >
            <Link to="/projects" className="flex items-center justify-center">
              View Projects &amp; Case Studies
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </Button>

          <Button
            asChild
            variant="hero"
            size="lg"
            className="group w-full sm:w-auto bg-gradient-to-r from-blue-500 to-teal-400 dark:from-blue-400 dark:to-teal-300 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-300"
          >
            <a
              href="/William_Greaney_UX_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center"
            >
              UX Resume
              <FileText className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform duration-300" />
            </a>
          </Button>

          {/* Secondary IT Resume CTA */}
          <Button
            asChild
            variant="elegant"
            size="lg"
            className="group w-full sm:w-auto border border-border/50 hover:border-primary/50 hover:text-primary transition-all duration-300"
          >
            <a
              href="/William_Greaney_IT_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center"
            >
              IT Resume
              <FileText className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform duration-300" />
            </a>
          </Button>

          {/* Secondary Navigation */}
          {[
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ].map(({ label, href }) => (
            <Button
              key={label}
              asChild
              variant="elegant"
              size="lg"
              className="group w-full sm:w-auto border border-border/50 hover:border-primary/50 hover:text-primary transition-all duration-300"
            >
              <Link to={href} className="flex items-center justify-center">
                {label}
              </Link>
            </Button>
          ))}
        </div>

        {/* Core Focus Areas */}
        <div
          aria-label="Core focus areas"
          className="flex flex-wrap justify-center gap-2 sm:gap-3"
        >
          {focusAreas.map((tag) => (
            <span
              key={tag.label}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-transform hover:scale-105 ${tag.classes}`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-5 lg:left-20 w-16 h-16 lg:w-20 lg:h-20 bg-primary/10 rounded-full animate-pulse" />
      <div className="absolute bottom-40 right-5 lg:right-32 w-12 h-12 lg:w-16 lg:h-16 bg-accent/10 rounded-full animate-pulse" />
      <div className="absolute top-1/3 right-5 lg:right-20 w-10 h-10 lg:w-12 lg:h-12 bg-primary/20 rounded-lg rotate-45 animate-pulse" />
    </section>
  );
};

export default Hero;
