import React from 'react';
import Hero3D from './Hero3D';

const Hero = () => {
  const scrollToProducts = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#000814]">
      {/* Spline 3D Background - Replace with your Spline scene URL */}
      <Hero3D sceneUrl="https://prod.spline.design/6Wq1QVXkY8QdLQaE/scene.splinecode" />

      {/* Electric Arc Background - Keep for additional visual effects */}
      <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {/* Left Arc */}
        <path
          d="M 0,400 Q 200,100 400,200"
          fill="none"
          stroke="url(#gradient1)"
          strokeWidth="3"
          className="animate-electric"
          style={{ filter: 'drop-shadow(0 0 20px rgba(0, 212, 255, 0.8))' }}
        />
        <path
          d="M 0,400 Q 200,100 400,200"
          fill="none"
          stroke="url(#gradient1)"
          strokeWidth="6"
          opacity="0.5"
          style={{ filter: 'blur(8px) drop-shadow(0 0 40px rgba(0, 212, 255, 1))' }}
        />
        
        {/* Right Arc */}
        <path
          d="M 1200,400 Q 1000,100 800,200"
          fill="none"
          stroke="url(#gradient2)"
          strokeWidth="3"
          className="animate-electric"
          style={{ filter: 'drop-shadow(0 0 20px rgba(0, 212, 255, 0.8))' }}
        />
        <path
          d="M 1200,400 Q 1000,100 800,200"
          fill="none"
          stroke="url(#gradient2)"
          strokeWidth="6"
          opacity="0.5"
          style={{ filter: 'blur(8px) drop-shadow(0 0 40px rgba(0, 212, 255, 1))' }}
        />
        
        {/* Top Arc */}
        <path
          d="M 300,50 Q 600,150 900,50"
          fill="none"
          stroke="url(#gradient3)"
          strokeWidth="2"
          className="animate-electric"
          style={{ filter: 'drop-shadow(0 0 15px rgba(0, 212, 255, 0.6))' }}
        />
        <path
          d="M 300,50 Q 600,150 900,50"
          fill="none"
          stroke="url(#gradient3)"
          strokeWidth="4"
          opacity="0.4"
          style={{ filter: 'blur(10px)' }}
        />
        
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#00D4FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#0066FF" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0066FF" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#00D4FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#00FFFF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      {/* Radial Glow */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/20 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-12 animate-fadeIn">
          
          {/* Main Logo/Brand */}
          <h1 className="text-7xl md:text-9xl font-bold leading-tight tracking-[0.3em]">
            <span className="block text-white glow-text animate-glow-pulse">
              FUTURE
            </span>
            <span className="block text-white glow-text animate-glow-pulse mt-4">
              MART
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-300 tracking-widest uppercase">
            E-Commerce That Simply Works
          </p>

          {/* CTA Button */}
          <div className="pt-8">
            <button
              onClick={scrollToProducts}
              className="px-12 py-4 bg-white text-[#000814] rounded-full font-bold text-lg tracking-wider uppercase hover:bg-[#00D4FF] hover:text-[#000814] transition-all duration-300 transform hover:scale-105 shadow-[0_0_30px_rgba(0,212,255,0.5)] hover:shadow-[0_0_50px_rgba(0,212,255,0.8)]"
            >
              Install FutureMart
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <button
          onClick={scrollToProducts}
          className="flex flex-col items-center space-y-2 text-gray-500 hover:text-[#00D4FF] transition-colors"
        >
          <span className="text-sm font-medium tracking-wider">Scroll to explore</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Hero;

