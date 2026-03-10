"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "Movara — Bicycle Website UI/UX",
      link: "https://www.behance.net/gallery/244220415/Movara-Bicycle-Website-UIUX-Design",
      image: "https://images.unsplash.com/photo-1579195727529-f80485df9378?q=80&w=1935&auto=format&fit=crop",
      problem: "Poor e-commerce conversion rates, product overload, cart abandonment.",
      process: [
        "1. Analyzed pain points via competitor research/user journey.",
        "2. Low-fi wireframes in Figma.",
        "3. High-fi mockups w/ filtering/configurator.",
        "4. Interactive prototype + usability testing.",
        "5. Design system w/ cycling colors/micro-interactions."
      ],
      results: "Prototype improved task completion 42%; est. 28% bounce reduction, 2.8% conversion lift.",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Healthcare Landing Page UI Design",
      link: "https://www.behance.net/gallery/243000793/Healthcare-Landing-Page-UI-Design",
      image: "https://images.unsplash.com/photo-1576091160550-2173ff9e5ee5?auto=format&fit=crop&q=80&w=1935",
      problem: "Poor patient acquisition, high bounce, cluttered info, low trust.",
      process: [
        "1. Studied conversion drop-offs/patient decisions.",
        "2. Mobile-first wireframes w/ CTAs.",
        "3. Clean layouts w/ trust elements.",
        "4. Responsive prototype + device testing.",
        "5. Refined hierarchy/accessibility."
      ],
      results: "87/100 usability score; 35% better booking completion; est. 25% bounce reduction.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Fit2Life Gym Project UI/UX",
      link: "https://www.behance.net/gallery/221317275/Fit2Life-Gym-Project",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1935",
      problem: "Poor engagement/dropouts, confusing nav, low motivation.",
      process: [
        "1. Mapped drop-off via usage data.",
        "2. Dashboard wireframes w/ recommendations.",
        "3. Gamified UI w/ scheduling.",
        "4. Prototyped flows + user testing.",
        "5. Responsive charts/notifications."
      ],
      results: "78% faster workout planning; projected 32% engagement boost.",
      color: "from-primary to-orange-400"
    },
    {
      title: "Galaxy Cafe Website UI/UX",
      link: "https://golden-linear-09090335.figma.site/",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1935",
      problemLabel: "Goal",
      problem: "To create an engaging, visually stunning website that reflects Galaxy Cafe’s cosmic ambiance, showcases specialty coffee and events, and encourages both online exploration and in-person visits.",
      process: [
        "Mapped user journey from homepage to menu and events.",
        "Created wireframes highlighting specialty coffee, cosmic ambiance, and community events.",
        "Designed engaging UI with featured menu items, customer testimonials, and event schedule.",
        "Prototyped interactive flows for online exploration and visit planning.",
        "Tested readability, navigation, and mobile responsiveness."
      ],
      results: "Enhanced online presence with clear storytelling; users can easily explore menu, book visits, and engage with the Galaxy Cafe community.\n\nThe design highlights the café’s cosmic vibes and stellar coffee experience, making it inviting for both locals and visitors.",
      color: "from-purple-500 to-indigo-600",
      linkText: "View on Website"
    },
    {
      title: "Loopin Chat Platform UI/UX",
      link: "https://loopin-forum.netlify.app/",
      image: "https://media.istockphoto.com/id/1937352224/vector/dynamic-vector-illustration-of-a-live-chat-service-concept-with-colorful-speech-bubbles.jpg?s=170667a&w=0&k=20&c=h24oX4KU_amlzCx73kQrjsVubX1iPNyUfrCx4mQo-3Y=",
      problemLabel: "Project Highlights",
      problem: "Built a seamless chat platform for users to connect instantly.\nEnabled easy service sharing, boosting collaboration and visibility.\nClean and intuitive navigation for effortless user experience.\nResponsive design ensures smooth access across desktop and mobile.\nIntegrated notifications to keep users informed and engaged.",
      process: [
        "Researched user needs and behaviors to optimize experience.",
        "Designed wireframes and prototypes focusing on simplicity and engagement.",
        "Developed interactive chat and service-sharing features.",
        "Conducted user testing to refine flows and UI."
      ],
      results: "Users can share services and connect faster than before.\nIncreased daily engagement and interaction metrics.\nPositive feedback on ease of navigation and communication.",
      color: "from-emerald-500 to-teal-500",
      linkText: "View Live Project"
    }
  ];

  return (
    <section className="py-24 bg-card w-full border-t border-[var(--border)]" id="projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-secondary">Projects</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Case studies demonstrating my process from problem identification to high-converting solutions.
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-background border border-[var(--border)] rounded-3xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all"
            >
              <div className="grid lg:grid-cols-2 lg:min-h-[500px]">
                {/* Thumbnail Side */}
                <div className={`relative h-64 lg:h-auto bg-gradient-to-br ${project.color} p-8 flex flex-col justify-end overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10 w-full h-full"></div>
                  
                  {project.image && (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" 
                    />
                  )}
                  
                  <div className="relative z-20 mt-auto">
                    <h3 className="text-3xl font-bold text-white mb-2 shadow-sm drop-shadow-md">{project.title.split('—')[0]}</h3>
                    <p className="text-white/90 font-medium drop-shadow-md">{project.title.includes('—') ? project.title.split('—')[1] : ''}</p>
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-8 lg:p-12 pl-lg-12 flex flex-col">
                  <h3 className="text-2xl font-bold text-foreground mb-6">{project.title}</h3>
                  
                  <div className="space-y-6 flex-grow">
                    <div>
                      <h4 className="text-primary font-bold uppercase tracking-wider text-sm mb-2">
                        {project.problemLabel || 'The Problem'}
                      </h4>
                      <p className="text-muted text-sm leading-relaxed whitespace-pre-line group-hover:text-foreground transition-colors">{project.problem}</p>
                    </div>

                    <div>
                      <h4 className="text-secondary font-bold uppercase tracking-wider text-sm mb-2">The Process</h4>
                      <ul className="text-muted text-sm leading-relaxed space-y-2 list-none">
                        {project.process.map((step, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-primary shrink-0 transition-opacity">▹</span>
                            <span className="group-hover:text-foreground transition-colors">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-card border border-[var(--border)] rounded-xl p-4 transition-colors group-hover:border-primary/50">
                      <h4 className="text-foreground font-bold uppercase tracking-wider text-sm mb-2">Results</h4>
                      <p className="text-primary font-medium whitespace-pre-line">{project.results}</p>
                    </div>
                  </div>

                  <div className="pt-6 mt-auto">
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-bold text-white bg-foreground hover:bg-primary transition-colors px-6 py-3 rounded-full"
                    >
                      {project.linkText || 'View on Behance'}
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
