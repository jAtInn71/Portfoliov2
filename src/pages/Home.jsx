import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, FileText, Sparkles, ArrowRight, Code2, Palette, Rocket, Zap } from 'lucide-react';

const Home = () => {
  const containerRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const words = ['Student', 'Executive Member at IEEE SOU SB ', 'Tech Enthusiast', 'Problem Solver', 'Innovator'];
  
  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Typing animation effect
  useEffect(() => {
    const currentWord = words[currentWordIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentWord.length) {
          setTypedText(currentWord.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(typedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? 60 : 100);
    
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentWordIndex, words]);

  // Load animation trigger
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Generate particles
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5
  }));

  return (
    <div className="min-h-screen w-full relative overflow-hidden" ref={containerRef}>
      
      {/* Animated Gradient Mesh Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/50"></div>
        
        {/* Animated Mesh Gradient */}
        <div 
          className="absolute w-[800px] h-[800px] -top-40 -right-40 opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
            transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        ></div>
        <div 
          className="absolute w-[600px] h-[600px] -bottom-20 -left-20 opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)',
            transform: `translate(${-mousePosition.x * 0.3}px, ${-mousePosition.y * 0.3}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        ></div>
        <div 
          className="absolute w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)',
            transform: `translate(calc(-50% + ${mousePosition.x * 0.2}px), calc(-50% + ${mousePosition.y * 0.2}px))`,
            transition: 'transform 0.3s ease-out'
          }}
        ></div>
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 opacity-40 particle-float"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`
            }}
          ></div>
        ))}
        
        {/* Grid Lines */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(to right, #6366f1 1px, transparent 1px),
                           linear-gradient(to bottom, #6366f1 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}></div>
      </div>
      
      {/* Main Content */}
      <div className="min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="w-full max-w-7xl mx-auto">
          
          {/* Hero Content */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left: Text Content */}
            <div className="order-2 lg:order-1">
              
              
              {/* Main Heading with Letter Animation */}
              <div className={`mb-6 transform transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '150ms' }}>
                <span className="text-lg sm:text-xl text-slate-500 font-medium block mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Hello, I'm
                </span>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  <span className="inline-block text-reveal">
                    {'Jatin'.split('').map((letter, i) => (
                      <span 
                        key={i} 
                        className="inline-block text-slate-800 hover:text-indigo-600 hover:-translate-y-2 transition-all duration-300 cursor-default"
                        style={{ animationDelay: `${i * 50}ms` }}
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                  <br />
                  <span className="inline-block mt-2">
                    {'Kavani'.split('').map((letter, i) => (
                      <span 
                        key={i} 
                        className="inline-block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent hover:scale-110 transition-transform duration-300 cursor-default"
                        style={{ animationDelay: `${(i + 5) * 50}ms` }}
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                </h1>
              </div>
              
              {/* Typing Effect with Glow */}
              <div 
                className={`flex items-center gap-3 mb-8 transform transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '300ms' }}
              >
                <div className="h-8 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
                <div className="text-xl sm:text-2xl lg:text-3xl text-slate-600 font-medium h-10 flex items-center" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  <span className="relative">
                    <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{typedText}</span>
                    <span className="inline-block w-0.5 h-7 bg-indigo-500 ml-1 animate-blink"></span>
                    <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 blur-2xl opacity-20"></span>
                  </span>
                </div>
              </div>
              
              {/* Description */}
              <p 
                className={`text-lg text-slate-600 leading-relaxed mb-10 max-w-lg transform transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", transitionDelay: '450ms' }}
              >
                Computer Engineering student at Silver Oak University, transforming ideas into
                <span className="font-semibold text-indigo-600"> digital reality</span>. Passionate about building scalable web applications and exploring new technologies.
              </p>

              {/* CTA Buttons */}
              <div 
                className={`flex flex-wrap gap-4 transform transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '600ms' }}
              >
                <a 
                  href="src/assets/JATIN KAVANI.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl text-white font-semibold flex items-center gap-3 overflow-hidden shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/40 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <span className="relative z-10">View Resume</span>
                  <FileText className="w-5 h-5 relative z-10 group-hover:rotate-12 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute inset-0 shimmer"></div>
                </a>
                <a 
                  href="#contact" 
                  className="group px-8 py-4 bg-white/80 backdrop-blur-xl rounded-2xl text-slate-700 font-semibold flex items-center gap-3 border-2 border-slate-200 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/50 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Get in Touch
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
              
              {/* Stats */}
              <div 
                className={`flex flex-wrap gap-8 mt-12 pt-8 border-t border-slate-200 transform transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '750ms' }}
              >
                {[
                  { value: '10+', label: 'Projects' },
                  { value: '5+', label: 'Certificates' },
                  { value: '2+', label: 'Years Learning' }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-500 mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: 3D Interactive Element */}
            <div className="order-1 lg:order-2 flex justify-center items-center">
              <div 
                className={`relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px] transform transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                style={{ 
                  transitionDelay: '400ms',
                  transform: `perspective(1000px) rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg) ${isLoaded ? 'scale(1)' : 'scale(0.9)'}`,
                  transition: 'transform 0.3s ease-out, opacity 1s ease-out'
                }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-3xl opacity-20 animate-pulse-slow"></div>
                
                {/* Main Card */}
                <div className="absolute inset-4 bg-white/90 backdrop-blur-2xl rounded-3xl border border-white/50 shadow-2xl overflow-hidden">
                  {/* Card Inner Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50"></div>
                  
                  {/* Animated Border */}
                  <div className="absolute inset-0 rounded-3xl border-gradient"></div>
                  
                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-center p-8">
                    {/* Code Symbol */}
                    <div className="text-6xl sm:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 animate-float" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      &lt;/&gt;
                    </div>
                    
                    {/* Title */}
                    <div className="text-center">
                      <div className="text-xl font-bold text-slate-800 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Full Stack</div>
                      <div className="text-lg text-purple-600 font-medium" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Developer</div>
                    </div>
                    
                    {/* Skill Icons */}
                    <div className="flex gap-4 mt-8">
                      {[
                        { icon: Code2, color: 'from-blue-500 to-cyan-500', delay: '0s' },
                        { icon: Palette, color: 'from-purple-500 to-pink-500', delay: '0.2s' },
                        { icon: Rocket, color: 'from-orange-500 to-amber-500', delay: '0.4s' },
                        { icon: Zap, color: 'from-emerald-500 to-teal-500', delay: '0.6s' }
                      ].map((item, i) => (
                        <div 
                          key={i} 
                          className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center shadow-lg transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer skill-icon`}
                          style={{ animationDelay: item.delay }}
                        >
                          <item.icon className="w-6 h-6 text-white" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Floating Tech Badges */}
                <div className="absolute -top-4 -left-4 px-4 py-2 bg-white rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-float" style={{ animationDelay: '0s' }}>
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                  <span className="text-sm font-medium text-slate-700">React.js</span>
                </div>
                <div className="absolute -top-2 -right-6 px-4 py-2 bg-white rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"></div>
                  <span className="text-sm font-medium text-slate-700">Node.js</span>
                </div>
                <div className="absolute -bottom-2 -left-6 px-4 py-2 bg-white rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-float" style={{ animationDelay: '2s' }}>
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                  <span className="text-sm font-medium text-slate-700">Python</span>
                </div>
                <div className="absolute -bottom-4 -right-4 px-4 py-2 bg-white rounded-xl shadow-xl border border-slate-100 flex items-center gap-2 animate-float" style={{ animationDelay: '1.5s' }}>
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500"></div>
                  <span className="text-sm font-medium text-slate-700">UI/UX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div 
          className="flex flex-col items-center gap-2 cursor-pointer group"
          onClick={() => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-xs font-medium text-slate-400 group-hover:text-indigo-500 transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Scroll to explore
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-slate-300 group-hover:border-indigo-400 flex justify-center pt-2 transition-colors">
            <div className="w-1.5 h-3 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full animate-scroll-indicator"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        .animate-blink {
          animation: blink 1s infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        @keyframes particle-float {
          0%, 100% { 
            transform: translateY(0) translateX(0);
            opacity: 0.4;
          }
          25% { 
            transform: translateY(-30vh) translateX(10vw);
            opacity: 0.2;
          }
          50% { 
            transform: translateY(-60vh) translateX(-5vw);
            opacity: 0.6;
          }
          75% { 
            transform: translateY(-90vh) translateX(15vw);
            opacity: 0.3;
          }
        }
        
        .particle-float {
          animation: particle-float linear infinite;
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.05); }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: shimmer 2s infinite;
        }
        
        @keyframes scroll-indicator {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.5; }
        }
        
        .animate-scroll-indicator {
          animation: scroll-indicator 1.5s ease-in-out infinite;
        }
        
        .border-gradient {
          background: linear-gradient(135deg, rgba(99,102,241,0.3), rgba(168,85,247,0.3), rgba(236,72,153,0.3));
          background-size: 200% 200%;
          animation: gradient-shift 4s ease infinite;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          padding: 2px;
        }
        
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .skill-icon {
          animation: skill-bounce 3s ease-in-out infinite;
        }
        
        @keyframes skill-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        @media (max-width: 640px) {
          .particle-float {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
