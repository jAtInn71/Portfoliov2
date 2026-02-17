import React, { useEffect, useRef, useState } from 'react';
import { Award, ExternalLink, Calendar, Building, CheckCircle, Clock, BookOpen, X, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Certificates = () => {
  const [filter, setFilter] = useState('all');
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const headerRef = useRef(null);
  const backgroundShapesRef = useRef(null);
  const learningGoalsRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Header animation
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { y: -40, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          stagger: 0.2,
          ease: "power3.out" 
        }
      );
    }
    
    // Background shapes animation
    if (backgroundShapesRef.current) {
      const shapes = backgroundShapesRef.current.children;
      gsap.fromTo(shapes, 
        { scale: 0.6, opacity: 0 },
        { 
          scale: 1, 
          opacity: 0.6, 
          duration: 2, 
          stagger: 0.3, 
          ease: "power2.out" 
        }
      );
      
      Array.from(shapes).forEach((shape, i) => {
        gsap.to(shape, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
          x: (i % 2 === 0) ? '5vw' : '-5vw',
          y: (i % 3 === 0) ? '5vh' : '-5vh',
          rotation: (i % 2 === 0) ? 15 : -15,
          ease: "none"
        });
      });
    }
    
    // Certificate cards animation
    if (cardRefs.current.length) {
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        
        ScrollTrigger.create({
          trigger: card,
          start: "top bottom-=100px",
          onEnter: () => {
            gsap.to(card, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              delay: index * 0.1,
              ease: "back.out(1.2)"
            });
          },
          once: true
        });
      });
    }
    
    // Learning goals section animation
    if (learningGoalsRef.current) {
      gsap.fromTo(
        learningGoalsRef.current,
        { y: 30, opacity: 0 },
        {
          scrollTrigger: {
            trigger: learningGoalsRef.current,
            start: "top bottom-=100px",
          },
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
        }
      );
    }
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [filter]);

  const certificates = [
    {
      id: 1,
      title: "Computer Networking Course",
      issuer: "National Skill Development Corporation",
      date: "2024",
      status: "completed",
      description: "Comprehensive course covering computer networking concepts, protocols, and security",
      image: 'https://wie20333.wordpress.com/wp-content/uploads/2025/10/screenshot-2025-09-04-190752-1.png',
      color: 'indigo'
    },
    {
      id: 2,
      title: "Ethical Hacking Course",
      issuer: "National Skill Development Corporation",
      date: "2024",
      status: "completed",
      description: "Comprehensive course on ethical hacking, penetration testing, and network security",
      image: 'https://wie20333.wordpress.com/wp-content/uploads/2025/10/screenshot-2025-09-04-190844.png',
      color: 'purple'
    },
    {
      id: 3,
      title: "Learn Java Beginner to Advanced",
      issuer: "IEEE Learning Network",
      date: "2024",
      status: "completed",
      description: "Comprehensive course covering Java programming from beginner to advanced topics",
      image: 'https://wie20333.wordpress.com/wp-content/uploads/2025/10/certificate-java.jpg',
      color: 'emerald'
    },
    {
      id: 4,
      title: "Python and Ethical Hacking",
      issuer: "Udemy",
      date: "2024",
      status: "completed",
      description: "Comprehensive course on Python programming with a focus on ethical hacking techniques",
      image: 'https://wie20333.wordpress.com/wp-content/uploads/2025/10/certificate-hacking.jpg',
      color: 'cyan'
    },
    {
      id: 5,
      title: "IEEE core committee member",
      issuer: "IEEE Student Branch",
      date: "2024",
      status: "completed",
      description: "Leadership development and professional skills for IEEE student members",
      image: 'https://your-wordpress-site.com/uploads/certificate-ieee-core-committee.jpg',
      color: 'orange'
    }
  ];

  const filteredCertificates = filter === 'all' ? certificates : certificates.filter(cert => cert.status === filter);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const modalOverlayRef = useRef(null);

  const openModalWithImage = (cert) => {
    setSelectedCert(cert);
    setSelectedImage(cert?.image ?? null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isModalOpen) closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isModalOpen]);

  const getCardGradient = (color) => {
    const gradients = {
      indigo: 'from-indigo-500 to-purple-500',
      purple: 'from-purple-500 to-pink-500',
      emerald: 'from-emerald-500 to-teal-500',
      cyan: 'from-cyan-500 to-blue-500',
      orange: 'from-orange-500 to-amber-500'
    };
    return gradients[color] || gradients.indigo;
  };

  const getIconBg = (color) => {
    const backgrounds = {
      indigo: 'bg-indigo-100 text-indigo-600',
      purple: 'bg-purple-100 text-purple-600',
      emerald: 'bg-emerald-100 text-emerald-600',
      cyan: 'bg-cyan-100 text-cyan-600',
      orange: 'bg-orange-100 text-orange-600'
    };
    return backgrounds[color] || backgrounds.indigo;
  };

  return (
    <div className="min-h-screen w-full relative" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      
      {/* Animated background blobs */}
      <div ref={backgroundShapesRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 relative z-10" ref={containerRef}>
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16" ref={headerRef}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-indigo-100 shadow-sm mb-6">
            <Award className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-600">My Achievements</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Certifications
            </span>
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-6 rounded-full"></div>
          
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            My journey of continuous learning, growth, and curiosity. Here are some milestones and future goals!
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {filteredCertificates.map((certificate, index) => (
            <div
              key={certificate.id}
              ref={el => cardRefs.current[index] = el}
              className="opacity-0 translate-y-10 scale-95 group"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 h-full flex flex-col group-hover:-translate-y-2">
                {/* Certificate Header with Gradient */}
                <div className={`h-28 sm:h-32 bg-gradient-to-r ${getCardGradient(certificate.color)} flex items-center justify-center relative overflow-hidden`}>
                  {/* Decorative Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 left-0 w-full h-full" style={{
                      backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.3) 0%, transparent 50%)'
                    }}></div>
                  </div>
                  
                  {/* Award Icon */}
                  <div className="relative">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      <Award className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-emerald-700">
                      <CheckCircle className="w-3 h-3" />
                      Completed
                    </span>
                  </div>
                </div>
                
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  {/* Certificate Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-3 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {certificate.title}
                  </h3>
                  
                  {/* Issuer and Date */}
                  <div className="flex flex-col gap-2 mb-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <div className={`w-6 h-6 rounded-lg ${getIconBg(certificate.color)} flex items-center justify-center`}>
                        <Building className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm">{certificate.issuer}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <div className={`w-6 h-6 rounded-lg ${getIconBg(certificate.color)} flex items-center justify-center`}>
                        <Calendar className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm">{certificate.date}</span>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed flex-1">
                    {certificate.description}
                  </p>
                  
                  {/* View Button */}
                  <button
                    onClick={() => openModalWithImage(certificate)}
                    className={`mt-5 w-full py-2.5 px-4 bg-gradient-to-r ${getCardGradient(certificate.color)} text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Certificate
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Learning Goals Section */}
        <div ref={learningGoalsRef} className="bg-white rounded-2xl shadow-xl p-8 sm:p-10 border border-slate-100 relative overflow-hidden">
          {/* Decorative gradient */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-100 to-transparent rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-100 to-transparent rounded-full blur-3xl opacity-50"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Continuous Learning Path
            </h3>
            
            <p className="text-slate-600 max-w-3xl mx-auto text-center text-base sm:text-lg leading-relaxed">
              I'm passionate about continuous learning and staying at the forefront of technology.
              <br className="hidden sm:block" />
              Let's connect and learn together!
            </p>
            
            {/* Decorative dots */}
            <div className="flex justify-center gap-2 mt-8">
              <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
              <div className="w-2 h-2 rounded-full bg-purple-400"></div>
              <div className="w-2 h-2 rounded-full bg-pink-400"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for viewing certificate image */}
      {isModalOpen && (
        <div
          ref={modalOverlayRef}
          onClick={(e) => { if (e.target === modalOverlayRef.current) closeModal(); }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
          aria-modal="true"
          role="dialog"
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] overflow-auto bg-white rounded-2xl shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-4 bg-white/90 backdrop-blur-sm border-b border-slate-100">
              <h4 className="font-semibold text-slate-800" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {selectedCert?.title}
              </h4>
              <button
                onClick={closeModal}
                className="w-8 h-8 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Close certificate"
              >
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>

            {/* Certificate Image */}
            <div className="p-4">
              <img
                src={selectedImage}
                alt="Certificate"
                className="w-full h-auto object-contain rounded-xl"
                style={{ background: '#f8fafc' }}
              />
            </div>
            
            {/* WordPress link / external link button */}
            {selectedCert?.wordpressLink && (
              <div className="p-4 border-t border-slate-100 text-center">
                <a
                  href={selectedCert.wordpressLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-medium text-sm transition-all hover:shadow-lg"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open on WordPress
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Certificates;
