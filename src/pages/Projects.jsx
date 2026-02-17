import React, { useEffect, useRef } from 'react';
import { ExternalLink, Calendar, Code, Globe, ArrowRight, Folder, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Projects = () => {
  const containerRef = useRef(null);
  const projectRefs = useRef([]);
  const headerRef = useRef(null);
  const ctaRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      description: "Modern, responsive portfolio built with React and TailwindCSS featuring smooth animations, creative layouts, and dynamic content rendering.",
      technologies: ["React", "TailwindCSS", "JavaScript", "HTML5"],
      category: "Web Development",
      status: "Completed",
      date: "2024",
      liveUrl: "https://port-12.vercel.app/",
      gradient: "from-indigo-500 to-purple-500",
      bgGradient: "from-indigo-50 to-purple-50"
    },
    {
      id: 2,
      title: "Restaurant Management App",
      description: "Full-stack application for restaurant owners to manage orders, inventory, staff scheduling, and customer relationships with real-time updates.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      category: "Full Stack",
      status: "Completed",
      date: "2023",
      liveUrl: "#",
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50"
    },
    {
      id: 3,
      title: "IEEE SOU SB Website",
      description: "Official website for IEEE Student Branch showcasing events, team members, achievements, and providing resources for IEEE members.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      category: "Web Development",
      status: "Live",
      date: "2023",
      liveUrl: "https://ieee-sou-sb-17.vercel.app/",
      gradient: "from-cyan-500 to-blue-500",
      bgGradient: "from-cyan-50 to-blue-50"
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isMobile = window.innerWidth < 768;
    
    if (headerRef.current) {
      gsap.fromTo(headerRef.current.children,
        { y: isMobile ? -20 : -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: "power2.out" }
      );
    }
    
    if (projectRefs.current.length) {
      projectRefs.current.forEach((ref, index) => {
        if (ref) {
          ScrollTrigger.create({
            trigger: ref,
            start: isMobile ? "top bottom-=30px" : "top bottom-=80px",
            onEnter: () => {
              gsap.to(ref, {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.6,
                delay: index * 0.1,
                ease: "power2.out"
              });
            },
            once: true
          });
        }
      });
    }
    
    if (ctaRef.current) {
      ScrollTrigger.create({
        trigger: ctaRef.current,
        start: isMobile ? "top 90%" : "top 85%",
        onEnter: () => {
          gsap.fromTo(ctaRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
          );
        },
        once: true
      });
    }
    
    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Live':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'In Progress':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen w-full relative py-16 sm:py-20" ref={containerRef}>
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 right-[15%] w-72 h-72 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-32 left-[10%] w-80 h-80 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #6366f1 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16" ref={headerRef}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-full border border-indigo-100 mb-4">
            <Folder className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-indigo-600" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Featured work</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <span className="text-slate-800">My </span>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h1>
          <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            A showcase of my development projects, from web applications to full-stack solutions.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={el => projectRefs.current[index] = el}
              className="opacity-0 scale-95 translate-y-8 group"
            >
              <div className="h-full bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-300">
                {/* Project Header */}
                <div className={`relative h-32 bg-gradient-to-r ${project.bgGradient} p-6 flex items-center justify-center overflow-hidden`}>
                  <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-10`}></div>
                  <div className={`p-4 rounded-2xl bg-gradient-to-r ${project.gradient} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Code className="w-8 h-8" />
                  </div>
                  {/* Status Badge */}
                  <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(project.status)}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {project.status}
                  </span>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {project.description}
                  </p>
                  
                  {/* Meta Info */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium text-slate-600" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-xs font-medium" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{project.date}</span>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-medium" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/btn w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r ${project.gradient} text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all duration-300`}
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    <Globe className="w-4 h-4" />
                    Live Demo
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center" ref={ctaRef}>
          <div className="inline-block bg-white rounded-3xl shadow-xl shadow-indigo-500/10 p-8 sm:p-10 border border-slate-100 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-full border border-indigo-100 mb-4">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span className="text-sm font-medium text-indigo-600" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Let's collaborate</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Interested in Working Together?
            </h3>
            <p className="text-slate-600 text-sm sm:text-base mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              I'm always excited to take on new challenges and collaborate on innovative projects.
            </p>
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 transition-all duration-300"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Start a Project
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
