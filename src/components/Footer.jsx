import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full bg-white border-t border-slate-100 py-12 px-4 sm:px-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {/* Brand/Logo Section */}
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>JK</span>
              </div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Portfolio
              </h2>
            </div>
            <p className="text-sm text-slate-500 mb-5 leading-relaxed">
              Creating innovative web solutions with cutting-edge technologies.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://twitter.com/yourusername" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-800 hover:text-white transition-all duration-300 text-slate-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a 
                href="https://github.com/jAtInn71" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-800 hover:text-white transition-all duration-300 text-slate-600"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="https://www.linkedin.com/in/jatin-kavani-195a80266/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 text-slate-600"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4">Quick Links</h3>
            {/* Mobile: 2 columns */}
            <ul className="block md:hidden grid grid-cols-2 gap-y-3 gap-x-6">
              <li>
                <a href="#home" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Home</a>
              </li>
              <li>
                <a href="#about" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">About</a>
              </li>
              <li>
                <a href="#skills" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Skills</a>
              </li>
              <li>
                <a href="#projects" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Projects</a>
              </li>
              <li>
                <a href="#certificates" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Certificates</a>
              </li>
              <li>
                <a href="#contact" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Contact</a>
              </li>
            </ul>

            {/* Desktop: vertical list */}
            <ul className="hidden md:block space-y-3">
              <li>
                <a href="#home" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Home</a>
              </li>
              <li>
                <a href="#about" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">About</a>
              </li>
              <li>
                <a href="#skills" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Skills</a>
              </li>
              <li>
                <a href="#projects" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Projects</a>
              </li>
              <li>
                <a href="#certificates" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Certificates</a>
              </li>
              <li>
                <a href="#contact" className="text-slate-500 hover:text-indigo-600 transition-colors text-sm">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-center group">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center mr-3 group-hover:bg-indigo-500 transition-colors">
                  <Mail className="w-4 h-4 text-indigo-600 group-hover:text-white transition-colors" />
                </div>
                <a href="mailto:jatinkavani877@gmail.com" className="text-slate-500 hover:text-indigo-600 text-sm transition-colors">jatinkavani877@gmail.com</a>
              </li>
              <li className="flex items-center group">
                <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center mr-3 group-hover:bg-purple-500 transition-colors">
                  <Phone className="w-4 h-4 text-purple-600 group-hover:text-white transition-colors" />
                </div>
                <a href="tel:+919265769775" className="text-slate-500 hover:text-indigo-600 text-sm transition-colors">+91 9265769775</a>
              </li>
              <li className="flex items-center group">
                <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center mr-3 group-hover:bg-pink-500 transition-colors">
                  <MapPin className="w-4 h-4 text-pink-600 group-hover:text-white transition-colors" />
                </div>
                <span className="text-slate-500 text-sm">Ahemedabad, Gujarat</span>
              </li>
            </ul>
          </div>

        </div>
        
        {/* Bottom Copyright */}
        <div className="border-t border-slate-100 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-slate-500 mb-4 sm:mb-0 flex items-center gap-1">
            © {currentYear} Jatin Kavani — Made with UI/UX Designer & Frontend Developer.
          </p>
          
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
            <div className="w-2 h-2 rounded-full bg-purple-400"></div>
            <div className="w-2 h-2 rounded-full bg-pink-400"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
