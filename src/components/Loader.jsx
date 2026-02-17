import React, { useEffect, useRef } from 'react';
import { Code } from 'lucide-react';

const Loader = ({ 
  title = "Loading", 
  subtitle = "J. K.",
  size = "md",
  icon = <Code className="w-8 h-8 text-indigo-600" />,
  isVisible = true,
  onExited = () => {}
}) => {
  // Size variants
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-20 h-20",
    lg: "w-24 h-24",
  };

  const loaderSize = sizeClasses[size] || sizeClasses.md;
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const handleTransitionEnd = (e) => {
      if (e.target === el && e.propertyName === 'opacity' && !isVisible) {
        onExited();
      }
    };

    el.addEventListener('transitionend', handleTransitionEnd);
    return () => el.removeEventListener('transitionend', handleTransitionEnd);
  }, [isVisible, onExited]);

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 loader-root ${isVisible ? '' : 'loader--hidden'}`}
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Decorative background blobs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      
      <div className="flex flex-col items-center relative z-10">
        {/* Spinner Container */}
        <div className="relative">
          {/* Outer rotating ring */}
          <div className={`${loaderSize} rounded-full border-4 border-slate-200 loader-ring`}></div>
          {/* Inner gradient ring */}
          <div className={`${loaderSize} rounded-full absolute top-0 left-0`} style={{
            background: 'conic-gradient(from 0deg, #6366f1, #8b5cf6, #a855f7, transparent)',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), black calc(100% - 4px))',
            WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), black calc(100% - 4px))',
            animation: 'loader-spin 1s linear infinite'
          }}></div>
          
          {/* Center icon */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center">
              {icon}
            </div>
          </div>
        </div>
        
        {/* Loading text */}
        <div className="mt-8 text-xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          <span className="loader-pulse bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{title}</span>
        </div>
        
        {/* Subtitle */}
        <div className="mt-2 text-sm text-slate-500">
          <span>{subtitle}</span>
        </div>
        
        {/* Decorative dots */}
        <div className="flex gap-1.5 mt-6">
          <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>

      <style jsx>{`
        .loader-root {
          transition: opacity 360ms ease, transform 360ms ease;
          opacity: 1;
          transform: translateY(0);
        }

        .loader--hidden {
          opacity: 0;
          transform: translateY(-6px);
          pointer-events: none;
        }

        @keyframes loader-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes loader-pulse {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }
        
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        .loader-ring {
          animation: loader-spin 2s linear infinite reverse;
          opacity: 0.5;
        }
        
        .loader-pulse {
          animation: loader-pulse 2s ease-in-out infinite;
        }
        
        .animate-blob {
          animation: blob 8s ease-in-out infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        /* Mobile optimizations */
        @media (max-width: 768px) {
          .loader-ring {
            animation-duration: 2.4s;
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;