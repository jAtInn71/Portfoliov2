import React, { useEffect, useRef } from 'react';
import { User, Sparkles, Target, Users, BookOpen } from 'lucide-react';
import me_photo from '../assets/me_photo.jpg';

const About = () => {
  const containerRef = useRef(null);
  const textRefs = useRef([]);
  const profileImageRef = useRef(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    
    // Animate text elements
    if (textRefs.current.length) {
      textRefs.current.forEach((ref, i) => {
        if (ref) {
          ref.style.opacity = '0';
          ref.style.transform = `translateY(${isMobile ? 20 : 30}px)`;
          
          setTimeout(() => {
            ref.style.transition = `all ${isMobile ? 0.6 : 0.8}s cubic-bezier(0.4, 0, 0.2, 1)`;
            ref.style.opacity = '1';
            ref.style.transform = 'translateY(0)';
          }, i * (isMobile ? 150 : 200));
        }
      });
    }
    
    // Animate profile image
    if (profileImageRef.current) {
      profileImageRef.current.style.opacity = '0';
      profileImageRef.current.style.transform = 'scale(0.9)';
      
      setTimeout(() => {
        profileImageRef.current.style.transition = 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
        profileImageRef.current.style.opacity = '1';
        profileImageRef.current.style.transform = 'scale(1)';
      }, isMobile ? 300 : 500);
    }
  }, []);

  const interests = [
    { icon: <Sparkles className="w-5 h-5" />, title: 'AI & Machine Learning', color: 'from-indigo-500 to-purple-500' },
    { icon: <Target className="w-5 h-5" />, title: 'Cybersecurity', color: 'from-rose-500 to-pink-500' },
    { icon: <BookOpen className="w-5 h-5" />, title: 'Web Development', color: 'from-cyan-500 to-blue-500' },
  ];

  const leadership = [
    { role: 'Webmaster', org: 'IEEE SOU WIE SB AG', type: 'Executive' },
    { role: 'Member', org: 'Google Developer Student Club', type: 'Active' },
  ];

  return (
    <div className="min-h-screen w-full relative overflow-hidden py-16 sm:py-20" ref={containerRef}>
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-[10%] w-64 h-64 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-20 right-[10%] w-72 h-72 bg-gradient-to-br from-orange-100 to-rose-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #6366f1 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={el => textRefs.current[0] = el} className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-full border border-indigo-100 mb-4">
            <User className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-indigo-600" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Get to know me</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <span className="text-slate-800">About </span>
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h1>
          <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            
            {/* Profile Image */}
            <div ref={el => textRefs.current[1] = el} className="flex items-center justify-center order-1 lg:order-2">
              <div className="relative" ref={profileImageRef}>
                {/* Background decoration */}
                <div className="absolute -inset-4 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl opacity-20 blur-2xl"></div>
                
                {/* Image container */}
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/20 border-4 border-white">
                  <img 
                    src={me_photo} 
                    alt="Jatin Kavani" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/30 to-transparent"></div>
                </div>
                
                {/* Floating badges */}
                <div className="absolute -top-3 -right-3 px-4 py-2 bg-white rounded-xl shadow-lg border border-indigo-100">
                  <span className="text-sm font-semibold text-indigo-600" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>CS Student</span>
                </div>
                <div className="absolute -bottom-3 -left-3 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl shadow-lg">
                  <span className="text-sm font-semibold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Developer</span>
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div ref={el => textRefs.current[2] = el} className="order-2 lg:order-1">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-indigo-500/5 p-6 sm:p-8 border border-slate-100">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Hello, I'm <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Jatin</span>
                </h2>
                
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  My goal is to collaborate on innovative projects and contribute to the ever-evolving 
                  landscape of technology while continuously learning and growing as a developer.
                </p>


                {/* Interests */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Interests & Focus Areas</h3>
                  <div className="flex flex-wrap gap-3">
                    {interests.map((item, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all duration-300"
                      >
                        <span className={`p-1.5 rounded-lg bg-gradient-to-r ${item.color} text-white`}>
                          {item.icon}
                        </span>
                        <span className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Leadership */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Leadership Roles</h3>
                  <div className="space-y-3">
                    {leadership.map((item, index) => (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100"
                      >
                        <div className="flex items-center gap-3">
                          <Users className="w-5 h-5 text-indigo-500" />
                          <div>
                            <p className="font-semibold text-slate-800 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.role}</p>
                            <p className="text-slate-500 text-xs" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.org}</p>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-white rounded-full text-xs font-medium text-indigo-600 border border-indigo-200" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          {item.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;