import React, { useEffect, useRef } from 'react';
import { Code, Layers, Cloud, Shield, Wrench, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Skills = () => {
  const containerRef = useRef(null);
  const sectionRefs = useRef([]);
  const headerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const isMobile = window.innerWidth < 768;
    
    if (headerRef.current) {
      gsap.fromTo(headerRef.current.children,
        { y: isMobile ? -20 : -30, opacity: 0 },
        { y: 0, opacity: 1, duration: isMobile ? 0.6 : 0.8, stagger: 0.15, ease: "power2.out" }
      );
    }
    
    if (sectionRefs.current.length) {
      sectionRefs.current.forEach((ref, index) => {
        if (!ref) return;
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
              ease: "back.out(1.2)"
            });
          },
          once: true
        });
      });
    }
    
    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }, []);

  const skillSections = [
    {
      id: 'frontend',
      title: 'Frontend',
      icon: <Code className="w-6 h-6" />,
      gradient: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-50 to-purple-50',
      technologies: [
        { name: 'React', icon: 'fab fa-react' },
        { name: 'JavaScript', icon: 'fab fa-js' },
        { name: 'HTML5', icon: 'fab fa-html5' },
        { name: 'CSS3', icon: 'fab fa-css3-alt' },
        { name: 'Tailwind CSS', icon: 'fab fa-css3' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend',
      icon: <Layers className="w-6 h-6" />,
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-50 to-teal-50',
      technologies: [
        { name: 'Node.js', icon: 'fab fa-node-js' },
        { name: 'Express', icon: 'fas fa-server' },
        { name: 'MongoDB', icon: 'fas fa-database' },
        { name: 'Firebase', icon: 'fas fa-fire' }
      ]
    },
    {
      id: 'cloud',
      title: 'Cloud Services',
      icon: <Cloud className="w-6 h-6" />,
      gradient: 'from-cyan-500 to-blue-500',
      bgGradient: 'from-cyan-50 to-blue-50',
      technologies: [
        { name: 'AWS S3', icon: 'fab fa-aws' },
        { name: 'Azure', icon: 'fab fa-microsoft' },
        { name: 'Cloud Functions', icon: 'fas fa-cloud' },
        { name: 'Cloud Storage', icon: 'fas fa-database' }
      ]
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      icon: <Shield className="w-6 h-6" />,
      gradient: 'from-rose-500 to-pink-500',
      bgGradient: 'from-rose-50 to-pink-50',
      technologies: [
        { name: 'Wireshark', icon: 'fas fa-network-wired' },
        { name: 'Kali Linux', icon: 'fab fa-linux' },
        { name: 'Nmap', icon: 'fas fa-search' },
        { name: 'Security Testing', icon: 'fas fa-shield-alt' }
      ]
    },
    {
      id: 'tools',
      title: 'Tools & Skills',
      icon: <Wrench className="w-6 h-6" />,
      gradient: 'from-orange-500 to-amber-500',
      bgGradient: 'from-orange-50 to-amber-50',
      technologies: [
        { name: 'Git', icon: 'fab fa-git-alt' },
        { name: 'npm', icon: 'fab fa-npm' },
        { name: 'VS Code', icon: 'fas fa-code' },
        { name: 'Figma', icon: 'fab fa-figma' },
        { name: 'UI/UX Design', icon: 'fas fa-paint-brush' }
      ]
    }
  ];

  return (
    <div className="min-h-screen w-full relative py-16 sm:py-20" ref={containerRef}>
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-72 h-72 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-1/4 right-[10%] w-80 h-80 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #6366f1 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16" ref={headerRef}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-full border border-indigo-100 mb-4">
            <Zap className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-indigo-600" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>My expertise</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <span className="text-slate-800">My </span>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Skills</span>
          </h1>
          <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-4"></div>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Technologies, tools, and platforms I work with to create innovative solutions.
          </p>
        </div>

        {/* Skill Sections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillSections.map((section, sectionIndex) => (
            <div 
              key={section.id}
              ref={el => sectionRefs.current[sectionIndex] = el}
              className="opacity-0 scale-95 translate-y-8 group"
            >
              <div className={`h-full bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300`}>
                {/* Card Header */}
                <div className={`px-6 py-5 bg-gradient-to-r ${section.bgGradient} border-b border-slate-100`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-r ${section.gradient} text-white shadow-lg`}>
                      {section.icon}
                    </div>
                    <h3 className="text-lg font-bold text-slate-800" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{section.title}</h3>
                  </div>
                </div>
                
                {/* Card Body */}
                <div className="p-6">
                  <div className="space-y-3">
                    {section.technologies.map((tech, techIndex) => (
                      <div key={techIndex} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-gradient-to-r hover:from-slate-50 hover:to-slate-100 transition-all group/item">
                        <i className={`${tech.icon} text-lg text-slate-500 group-hover/item:text-indigo-500 transition-colors`}></i>
                        <span className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{tech.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
    </div>
  );
};

export default Skills;
