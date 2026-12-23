// src/pages/About.tsx
import profileImage from "@/assets/profile-photo.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { GraduationCap, Cpu, Layers } from "lucide-react";

const About = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  const skills = [
    "Information Architecture", "Design Systems", "UX-First Prototyping", "State Management",
    "Interaction Design", "React", "TypeScript", "SvelteKit",
    "Three.js", "HTMX", "Tailwind CSS", "Async Workflows"
  ];

  const tools = [
    "Figma", "FigJam", "GitHub Copilot", "Gemini", "Claude",
    "shadcn/ui", "Radix UI", "Vite", "Netlify", "GitHub"
  ];

  return (
    <section 
      id="about" 
      ref={ref}
      className="py-16 sm:py-20 px-4 sm:px-6 bg-background"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className={`text-center mb-12 sm:mb-16 animate-on-scroll ${isVisible ? 'visible' : ''}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-500 to-teal-400 dark:from-blue-400 dark:to-teal-300 bg-clip-text text-transparent">
            UX Engineer & Information Architect
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            I design problem-first tools, spatial interfaces, and component-driven systems using 
            schema-first architecture, comparative signals, and low-friction navigation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">

          {/* Profile Image */}
          <div className={`flex justify-center lg:justify-end animate-on-scroll stagger-1 ${isVisible ? 'visible' : ''}`}>
            <div className="relative">
              <div className="w-64 sm:w-80 h-64 sm:h-80 rounded-2xl overflow-hidden shadow-large">
                <img 
                  src={profileImage} 
                  alt="William Greaney - UX Engineer" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={`space-y-8 animate-on-scroll stagger-2 ${isVisible ? 'visible' : ''}`}>
            {/* Core Positioning */}
            <div className="leading-relaxed text-muted-foreground space-y-5">
              <p className="text-sm sm:text-base">
                I'm a Computer Science-trained UX Engineer focused on structural clarity, state transitions, 
                and component architecture. My process centers on building tools that make complex decisions approachable.
              </p>

              <p className="text-sm sm:text-base">
                I build decision engines like <strong>EchoGlaze</strong> — an evolution of my earlier travel planner 
                that replaces volatile cost estimates and cluttered pages with clean Information Architecture, 
                comparative signals, and likelihood-based filtering.
              </p>

              <p className="text-sm sm:text-base">
                I also build spatial and cultural systems like <strong>VibeOS</strong>, a lightweight 3D aesthetic catalog 
                built with Three.js and HTMX without static media bloat, and <strong>Vespera</strong>, a global etiquette 
                and social-spaces database focused on safety expectations and structural readability.
              </p>

              <p className="text-sm sm:text-base">
                I learn by shipping complete, functional prototypes, tightening my FigJam-to-code feedback loops, 
                and iterating based on real-world constraints while balancing part-time operations work.
              </p>

              <div className="mt-6 p-5 bg-blue-100/40 dark:bg-blue-800/10 rounded-lg border-l-4 border-blue-400">
                <p className="text-sm sm:text-base text-blue-800 dark:text-blue-300 italic text-balance">
                  "Working part-time gave me something rare in tech: pacing. It let me slow down, think clearly, 
                  and prioritize structure over speed. That's why EchoGlaze, Vespera, and VibeOS became 
                  clarity-first systems instead of rushed MVPs."
                </p>
              </div>
            </div>

            {/* Foundations Phase */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 rounded-xl p-6 border border-green-200 dark:border-green-800/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h4 className="font-semibold">Computer Science Foundations</h4>
                  <p className="text-xs text-muted-foreground">North Central College • 2021 – May 2025</p>
                </div>
              </div>

              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-green-500 rounded-full mt-2"></div>
                  <span>B.A. in Computer Science: Data Structures, Algorithms, Databases, Linux, and Operating Systems</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-green-500 rounded-full mt-2"></div>
                  <span>Built full-stack web applications and interactive browser games using HTML, CSS, and JavaScript</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-green-500 rounded-full mt-2"></div>
                  <span>Engineered MingleMap (senior capstone) and discovered UI/UX and human-centered design</span>
                </li>
              </ul>
            </div>

            {/* Modern Tooling */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/10 dark:to-cyan-900/10 rounded-xl p-6 border border-blue-200 dark:border-blue-800/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Cpu className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-semibold">Modern Frontend & Systems</h4>
                  <p className="text-xs text-muted-foreground">Summer – Fall 2025</p>
                </div>
              </div>

              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-500 rounded-full mt-2"></div>
                  <span>Adopted React, SvelteKit, TypeScript, and Tailwind CSS for component-driven UI</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-500 rounded-full mt-2"></div>
                  <span>Implemented 8-point grid architectures, design tokens, and accessible state transitions</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-500 rounded-full mt-2"></div>
                  <span>Launched Vespera and V1 of EchoTrip while testing AI-assisted prototyping workflows</span>
                </li>
              </ul>
            </div>

            {/* Production Focus */}
            <div className="bg-gradient-to-br from-blue-600/10 to-indigo-600/10 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 border border-blue-600/20 dark:border-blue-800/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-600 dark:bg-blue-700 rounded-lg">
                  <Layers className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold">IA-First & Spatial Prototyping</h4>
                  <p className="text-xs text-blue-700 dark:text-blue-300">2026 – Present</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-2"></div>
                  <span>Redesigned EchoTrip into EchoGlaze, streamlining schemas into a likelihood-based decision engine</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-2"></div>
                  <span>Built VibeOS with Three.js and HTMX, replacing heavy media files with interactive 3D scenes</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-2"></div>
                  <span>Refined tight FigJam ↔ Code loops to protect Developer Experience (DX) and UI clarity</span>
                </li>
              </ul>
            </div>
            {/* Design Philosophy */}
            <div className="p-6 bg-surface/50 rounded-xl border border-border/50 space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Design Philosophy</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• <strong>Problem-first</strong>: I design from structural constraints, not feature checklists.</li>
                <li>• <strong>Information Architecture as leverage</strong>: Clear schemas and comparative signals eliminate unnecessary UI clutter.</li>
                <li>• <strong>UX-first prototyping</strong>: Meaning, state flow, and structure come before visual polish.</li>
                <li>• <strong>Developer Experience protects UX</strong>: Maintainable codebases lead to faster, cleaner user interfaces.</li>
                <li>• <strong>Async-fit workflows</strong>: Tools built for clarity, self-direction, and remote collaboration.</li>
              </ul>
            </div>

            {/* Independent UX Engineering Work */}
            <div className="p-6 bg-surface/50 rounded-xl border border-border/50 space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Independent UX Engineering Work</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <strong>VibeOS (2026)</strong> — Interactive 3D web app built with Three.js and HTMX that catalogs 
                  visual aesthetics through custom spatial scenes and first-person navigation without static image assets.
                </p>
                <p>
                  <strong>EchoGlaze (2025–2026)</strong> — Remote-work decision engine built with SvelteKit and TypeScript, 
                  using Information Architecture and probability signals to simplify relocation and travel logistics.
                </p>
                <p>
                  <strong>Vespera (2025)</strong> — UX-first global drinks and social-spaces explorer built with SvelteKit, 
                  focusing on semantic systems, cultural context, and safety readability.
                </p>
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-6 p-6 bg-surface/50 rounded-xl border border-border/50">
              <h3 className="text-xl font-semibold text-foreground mb-4">Experience</h3>

              {/* Tech roles */}
              <div>
                <h4 className="text-lg font-medium text-card-foreground mb-1">AI Agent Engineer Intern · BCAMP</h4>
                <p className="text-sm text-muted-foreground">Apr – May 2025 · Remote · San Francisco, CA</p>
                <p className="text-sm mt-1">Engineered Python-based AI agent prototypes and structured workflows for rapid iteration.</p>
              </div>

              <div>
                <h4 className="text-lg font-medium text-card-foreground mb-1">Founder · Startery X Antler</h4>
                <p className="text-sm text-muted-foreground">May – Jun 2025 · Remote</p>
                <p className="text-sm mt-1">Built the SkillsHub platform MVP using agile prototyping and AI-assisted development tools.</p>
              </div>

              {/* Non-tech roles */}
              <div className="pt-4 mt-4 border-t border-border/50">
                <h4 className="text-lg font-medium text-card-foreground mb-2">Customer-Facing & Operations</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <strong>Meat & Seafood Clerk</strong> · Jewel-Osco (Current)<br/>
                    <span className="text-muted-foreground">
                      Developed fast situational tracking, real-time customer communication, inventory navigation, and strict sanitation compliance in a high-volume environment.
                    </span>
                  </div>
                  <div>
                    <strong>Amusement Ride Assistant</strong> · Bengkstons<br/>
                    <span className="text-muted-foreground">
                      Practiced real-time risk communication, safety protocol enforcement, clear guest instructions, and crowd flow management.
                    </span>
                  </div>
                  <div>
                    <strong>Facilities Custodian</strong> · Summer School<br/>
                    <span className="text-muted-foreground">
                      Maintained organized spaces through systematic maintenance and efficient room-turnover workflows.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills + Tools */}
            <div className="mt-8 space-y-6">
              <div>
                <h4 className="text-lg font-medium mb-4 text-foreground">Core Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-surface text-surface-foreground rounded-full border border-border/50 text-xs font-medium hover:bg-primary/5 hover:border-primary/50 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium mb-3 text-foreground">Tooling</h4>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-gradient-to-r from-blue-500/10 to-teal-400/10 text-blue-700 dark:text-blue-400 rounded-full border border-blue-500/30 text-xs font-medium hover:bg-blue-500/20 transition-all"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-surface/50 border-t border-border/50 py-12 px-6 mt-16">
        <p className="text-sm text-muted-foreground text-center">
          © 2026 William Greaney. All rights reserved. Built with React, TypeScript, and Tailwind CSS.
        </p>
      </footer>
    </section>
  );
};

export default About;
