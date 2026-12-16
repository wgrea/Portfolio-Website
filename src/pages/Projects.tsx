// src/pages/Projects.tsx

import { getProjectById, projects } from "@/data/projectsData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";
import { 
  GraduationCap, 
  ShoppingBag, 
  Globe,
  Cpu,
  Sparkles,
  Rocket
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  
  const vibeosProject = getProjectById("vibeos");
  const echoglazeProject = getProjectById("echoglaze");
  const vesperaProject = getProjectById("vespera");
  
  // Group projects by main categories
  const categoryStats = {
    enhancedSchool: projects.filter(p => p.type === 'enhanced-school').length,
    travel: projects.filter(p => p.category === 'travel').length,
    platforms: projects.filter(p => ['platform', 'ecommerce', 'social', 'dating'].includes(p.category)).length,
    ecommerce: projects.filter(p => p.category === 'ecommerce').length,
    game: projects.filter(p => p.category === 'game').length,
    social: projects.filter(p => p.category === 'social' || p.category === 'dating').length,
  };

  const FeaturedCard = ({ project, icon, badge, color = "blue", roadmapNote }) => {
    const colorStyles = {
      purple: {
        card: "from-purple-50 to-indigo-50 dark:from-purple-900/10 dark:to-indigo-900/10 border-purple-200",
        iconBg: "bg-purple-100 dark:bg-purple-900/30",
        badgeText: "text-purple-600 dark:text-purple-400",
      },
      blue: {
        card: "from-blue-50 to-teal-50 dark:from-blue-900/10 dark:to-teal-900/10 border-blue-200",
        iconBg: "bg-blue-100 dark:bg-blue-900/30",
        badgeText: "text-blue-600 dark:text-blue-400",
      },
      orange: {
        card: "from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 border-orange-200",
        iconBg: "bg-orange-100 dark:bg-orange-900/30",
        badgeText: "text-orange-600 dark:text-orange-400",
      }
    };

    const currentStyle = colorStyles[color] || colorStyles.blue;

    return (
      <div className={`bg-gradient-to-br ${currentStyle.card} rounded-2xl p-6 sm:p-8 border dark:border-opacity-30 flex flex-col`}>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 ${currentStyle.iconBg} rounded-lg`}>
              {icon}
            </div>
            <div>
              <h2 className="text-xl font-bold">{project.title}</h2>
              <span className={`text-xs font-medium ${currentStyle.badgeText} uppercase tracking-wider`}>
                {badge}
              </span>
            </div>
          </div>
        </div>
        
        <p className="text-sm sm:text-base text-muted-foreground mb-4">
          {project.shortDescription}
        </p>

        {roadmapNote && (
          <div className="mb-5 p-3.5 rounded-xl bg-surface/60 border border-border/50 text-xs sm:text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Architecture & Roadmap: </span>
            {roadmapNote}
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech, i) => (
            <span key={i} className="px-2.5 py-1 bg-surface/50 text-[10px] font-bold rounded border border-border/50 uppercase">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-3 mt-auto">
          {project.liveUrl && (
            <Button size="sm" asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>
            </Button>
          )}
          <Button size="sm" variant="outline" asChild>
            <Link to={`/projects/${project.id}`}>Details</Link>
          </Button>
        </div>
      </div>
    );
  };

  return (
    <section 
      id="projects" 
      ref={ref}
      className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-surface/5 to-transparent"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Prototypes + Case Studies</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-teal-500 dark:from-blue-400 dark:to-teal-300 bg-clip-text text-transparent">
            Explore My UX Process
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Dive into interactive prototypes and narrative case studies that trace my journey from concept to polished product experiences.
          </p>
        </div>

        {/* Ranked Featured Projects: VibeOS -> EchoGlaze -> Vespera */}
        <div className={`mb-16 transition-all duration-700 delay-100 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold mb-2">Featured Projects</h3>
            <p className="text-muted-foreground">Ranked by systems complexity, interaction architecture, and UX depth</p>
          </div>
          
          <div className="flex flex-col gap-8">
            {/* 1. VibeOS */}
            {vibeosProject && (
              <FeaturedCard 
                project={vibeosProject}
                icon={<Cpu className="w-6 h-6 text-purple-600" />}
                badge="Flagship System • #1"
                color="purple"
roadmapNote="Zero-database mockup OS combining modular CSS design tokens, HTMX state transitions, and interactive Three.js 3D viewports. Future plans include expanding the aesthetic roster and linking out to standalone apps for larger, full-scale aesthetic worlds."

              />
            )}

            {/* 2. EchoGlaze */}
            {echoglazeProject && (
              <FeaturedCard 
                project={echoglazeProject}
                icon={<Rocket className="w-6 h-6 text-blue-600" />}
                badge="Decision Engine • #2"
                color="blue"
                roadmapNote="Converted to HTMX (local build ready, deployment pending) with planned Three.js visuals. Expanding from a nomad planner into a relocation and apartment-hunting decision tool."
              />
            )}

            {/* 3. Vespera */}
            {vesperaProject && (
              <FeaturedCard 
                project={vesperaProject} 
                icon={<Globe className="w-6 h-6 text-orange-600" />} 
                badge="UX-First Prototype • #3"
                color="orange"
                roadmapNote="Planned migration to HTMX alongside Three.js 3D objects. Evolving to keep social drinking enjoyable while making it easier to discover fun venues and build real connections."
              />
            )}
          </div>
        </div>

        {/* Continue Exploring */}
        <div 
          className={`mt-20 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-base font-semibold text-center mb-4 text-muted-foreground">
            Continue Exploring
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
            {/* Academic */}
            <Link to="/projects/academic">
              <div className="group p-4 rounded-lg border border-border/40 bg-surface/40 hover:bg-surface transition-all cursor-pointer text-center">
                <GraduationCap className="w-4 h-4 mx-auto mb-2 text-muted-foreground group-hover:text-green-600 transition-colors" />
                <h4 className="font-medium group-hover:text-green-600 transition-colors">
                  Enhanced Academic Work
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {categoryStats.enhancedSchool} projects
                </p>
              </div>
            </Link>

            {/* Travel */}
            <Link to="/projects/travel">
              <div className="group p-4 rounded-lg border border-border/40 bg-surface/40 hover:bg-surface transition-all cursor-pointer text-center">
                <Globe className="w-4 h-4 mx-auto mb-2 text-muted-foreground group-hover:text-blue-600 transition-colors" />
                <h4 className="font-medium group-hover:text-blue-600 transition-colors">
                  Travel & Discovery
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {categoryStats.travel} projects
                </p>
              </div>
            </Link>

            {/* Platforms */}
            <Link to="/projects/platforms">
              <div className="group p-4 rounded-lg border border-border/40 bg-surface/40 hover:bg-surface transition-all cursor-pointer text-center">
                <ShoppingBag className="w-4 h-4 mx-auto mb-2 text-muted-foreground group-hover:text-purple-600 transition-colors" />
                <h4 className="font-medium group-hover:text-purple-600 transition-colors">
                  Platforms & Commerce
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {categoryStats.platforms + categoryStats.ecommerce} projects
                </p>
              </div>
            </Link>
          </div>

          {/* Subtle Post-Mortem Archive Link */}
          <div className="mt-6 text-center">
            <Link
              to="/projects/cancelled"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
            >
              <span>Archived Post-Mortem: Why I sunsetted SkillsHub (and how it evolved into VibeOS) →</span>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-surface/50 border-t border-border/50 py-12 px-6 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 William Greaney. All rights reserved. Built with React, TypeScript, and Tailwind CSS.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default Projects;
